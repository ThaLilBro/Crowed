(function () {
  'use strict';

  var PENDING_STORAGE_KEY = 'crowed_stripe_pending_v1';
  var PENDING_MAX_AGE_MS = 2 * 60 * 60 * 1000; // 2 horas
  var busy = false;

  function setStatusBox(message, tone) {
    var box = document.getElementById('stripe-checkout-status');
    if (!box) return;
    if (!message) {
      box.classList.add('hidden');
      box.textContent = '';
      box.className = 'stripe-checkout-status hidden';
      return;
    }
    box.className = 'stripe-checkout-status' + (tone ? (' is-' + tone) : '');
    box.textContent = message;
  }

  function setPrimaryBtnLoading(isLoading) {
    var btn = document.getElementById('btn-stripe-checkout-real');
    var lbl = document.getElementById('btn-stripe-checkout-amt');
    if (!btn) return;
    btn.disabled = Boolean(isLoading);
    if (lbl) {
      if (isLoading) {
        lbl.dataset.prevText = lbl.textContent || '';
        lbl.textContent = 'Conectando con Stripe...';
      } else if (lbl.dataset.prevText) {
        lbl.textContent = lbl.dataset.prevText;
      }
    }
  }

  function buildReturnUrl() {
    var cur = new URL(window.location.href);
    cur.searchParams.delete('stripe_status');
    cur.searchParams.delete('session_id');
    var slug = typeof tenantId !== 'undefined' && tenantId ? tenantId : 'escandon';
    var host = (cur.hostname || '').toLowerCase();
    if (!cur.searchParams.get('restaurante') && !cur.searchParams.get('r') && host.indexOf(slug + '.') !== 0) {
      cur.searchParams.set('restaurante', slug);
    }
    return cur.toString();
  }

  function collectSessionItems(session) {
    if (!session) return [];
    if (session.mode === 'prepay_order' && session.draftOrder && Array.isArray(session.draftOrder.items)) {
      return session.draftOrder.items.map(function (it) {
        return {
          name: String(it.name || 'Platillo'),
          price: Number(it.price) || 0,
          qty: Math.max(1, Number(it.qty) || 1)
        };
      });
    }
    if (session.mode === 'prepay_reservation' && session.reservationDraft && Array.isArray(session.reservationDraft.preorderItems) && session.reservationDraft.preorderItems.length > 0) {
      return session.reservationDraft.preorderItems.map(function (it) {
        return {
          name: String(it.name || 'Pre-orden'),
          price: Number(it.price) || 0,
          qty: Math.max(1, Number(it.qty) || 1)
        };
      });
    }
    return [];
  }

  function savePendingSession(session, connectedAccountId) {
    try {
      localStorage.setItem(PENDING_STORAGE_KEY, JSON.stringify({
        savedAt: Date.now(),
        tenantId: typeof tenantId !== 'undefined' ? tenantId : 'escandon',
        connectedAccountId: connectedAccountId || '',
        session: session
      }));
    } catch (e) {}
  }

  function readPendingSession() {
    try {
      var raw = localStorage.getItem(PENDING_STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.session) return null;
      if (parsed.savedAt && (Date.now() - Number(parsed.savedAt)) > PENDING_MAX_AGE_MS) {
        localStorage.removeItem(PENDING_STORAGE_KEY);
        return null;
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function clearPendingSession() {
    try {
      localStorage.removeItem(PENDING_STORAGE_KEY);
    } catch (e) {}
  }

  function startCheckout() {
    if (busy) return;
    var session = typeof window.getActivePaymentSession === 'function'
      ? window.getActivePaymentSession()
      : (typeof activePaymentSession !== 'undefined' ? activePaymentSession : null);
    if (!session) {
      if (typeof showToast === 'function') showToast('Abre primero tu resumen de pago.');
      return;
    }

    var grand = Number(session.grandTotal) || 0;
    if (grand < 10) {
      setStatusBox('El monto mínimo para pagar con Stripe es de $10.00 MXN.', 'warn');
      return;
    }

    busy = true;
    setStatusBox('', '');
    setPrimaryBtnLoading(true);

    var profile = typeof getActiveTenantProfile === 'function' ? getActiveTenantProfile() : { name: 'Escandón', id: 'escandon' };
    var connectedAccountId = (window.CrowedConnect && typeof window.CrowedConnect.getActiveConnectedAccountId === 'function')
      ? window.CrowedConnect.getActiveConnectedAccountId()
      : '';
    var payload = {
      mode: session.mode || 'prepay_order',
      tenantId: typeof tenantId !== 'undefined' ? tenantId : (profile.id || 'escandon'),
      restaurantName: profile.name || 'Escandón',
      connectedAccountId: connectedAccountId,
      table: session.table || '',
      guestName: session.guestName || '',
      subtotal: Number(session.subtotal) || 0,
      deliveryFee: Number(session.deliveryFee) || 0,
      tipAmount: Number(session.tipAmount) || 0,
      grandTotal: grand,
      items: collectSessionItems(session),
      returnUrl: buildReturnUrl()
    };

    savePendingSession(session, connectedAccountId);

    fetch('/api/create-checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res.json().catch(function () { return null; }).then(function (data) {
          return { status: res.status, ok: res.ok, data: data };
        });
      })
      .then(function (out) {
        if (out.ok && out.data && out.data.ok && out.data.url) {
          window.location.href = out.data.url;
          return;
        }
        busy = false;
        setPrimaryBtnLoading(false);
        clearPendingSession();

        if (out.status === 404 || (out.data && out.data.code === 'STRIPE_NOT_CONFIGURED')) {
          setStatusBox(
            'Stripe Checkout en vivo se activa al subir a Cloudflare Pages y configurar STRIPE_SECRET_KEY. Mientras tanto puedes probar con la tarjeta local abajo.',
            'info'
          );
          return;
        }
        var errMsg = (out.data && out.data.error) || 'No se pudo iniciar Stripe Checkout. Intenta de nuevo.';
        setStatusBox(errMsg, 'error');
      })
      .catch(function () {
        busy = false;
        setPrimaryBtnLoading(false);
        clearPendingSession();
        setStatusBox(
          'No encontramos el endpoint /api/create-checkout en este entorno local. En Cloudflare Pages se activa automáticamente.',
          'info'
        );
      });
  }

  function cleanStripeParamsFromUrl() {
    try {
      var u = new URL(window.location.href);
      u.searchParams.delete('stripe_status');
      u.searchParams.delete('session_id');
      u.searchParams.delete('stripe_acct');
      window.history.replaceState({}, '', u.toString());
    } catch (e) {}
  }

  function handleStripeReturn() {
    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (e) {
      return;
    }
    var status = (params.get('stripe_status') || '').toLowerCase();
    var sessionId = (params.get('session_id') || '').trim();
    var acctFromUrl = (params.get('stripe_acct') || '').trim();
    if (!status) return;

    cleanStripeParamsFromUrl();

    if (status === 'cancel') {
      clearPendingSession();
      if (typeof showToast === 'function') {
        showToast('Pago cancelado en Stripe · Tu pedido sigue listo.');
      }
      return;
    }

    if (status !== 'success' || !sessionId) return;

    var pending = readPendingSession();
    if (!pending || !pending.session) return;

    if (typeof showToast === 'function') {
      showToast('Verificando pago con Stripe...');
    }

    var acctToVerify = acctFromUrl || pending.connectedAccountId || '';
    var verifyUrl = '/api/verify-checkout?session_id=' + encodeURIComponent(sessionId) +
      (acctToVerify ? ('&account_id=' + encodeURIComponent(acctToVerify)) : '');

    fetch(verifyUrl)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !data.ok || !data.paid) {
          if (typeof showToast === 'function') {
            showToast('No pudimos confirmar el pago todavía. Revisa tu tarjeta.');
          }
          return;
        }

        clearPendingSession();
        if (typeof window.setActivePaymentSession === 'function') {
          window.setActivePaymentSession(pending.session);
        } else {
          window.activePaymentSession = pending.session;
        }

        if (typeof window.completeDigitalPayment === 'function') {
          window.completeDigitalPayment({
            paymentMethod: 'stripe_checkout',
            paymentLabel: data.livemode ? 'Stripe Checkout' : 'Stripe (Prueba)',
            paymentRef: data.paymentIntent || sessionId
          });
        }
      })
      .catch(function () {
        if (typeof showToast === 'function') {
          showToast('Error al verificar tu pago con Stripe.');
        }
      });
  }

  window.CrowedStripe = {
    startCheckout: startCheckout,
    handleStripeReturn: handleStripeReturn,
    clearStatus: function () { setStatusBox('', ''); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleStripeReturn);
  } else {
    setTimeout(handleStripeReturn, 120);
  }
})();
