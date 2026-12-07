(function () {
  'use strict';

  var LOCAL_KEY_PREFIX = 'crowed_connect_v1_';
  var FETCH_TIMEOUT_MS = 4500;

  var CC_SVG = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7-3 7 3"/><path d="M4 10v11"/><path d="M20 10v11"/><path d="M8 14v3"/><path d="M12 14v3"/><path d="M16 14v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><polyline points="21 3 21 8 16 8"/></svg>'
  };

  var state = {
    isOpen: false,
    loading: false,
    verifying: false,
    notice: '',
    noticeTone: '', // 'info' | 'error' | 'ok'
    emailDraft: '',
    manualOpen: false,
    manualAcctDraft: '',
    confirmUnlink: false,
    record: null // { accountId, chargesEnabled, payoutsEnabled, detailsSubmitted, businessName, email, verifiedByStripe, updatedAt }
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getActiveSlug() {
    if (typeof tenantId !== 'undefined' && tenantId) {
      return String(tenantId).trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'escandon';
    }
    return 'escandon';
  }

  function getRestaurantName() {
    if (typeof getActiveTenantProfile === 'function') {
      var p = getActiveTenantProfile();
      if (p && p.name) return p.name;
    }
    return 'Escandón';
  }

  function getRtdbBaseUrl() {
    if (typeof CLOUD_CONFIG !== 'undefined' && CLOUD_CONFIG.firebaseDatabaseURL) {
      return String(CLOUD_CONFIG.firebaseDatabaseURL).replace(/\/+$/, '');
    }
    return '';
  }

  function fetchWithTimeout(url, options) {
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = null;
    var opts = Object.assign({}, options || {});
    if (controller) {
      opts.signal = controller.signal;
      timer = setTimeout(function () {
        try { controller.abort(); } catch (e) {}
      }, FETCH_TIMEOUT_MS);
    }
    return fetch(url, opts)
      .then(function (r) {
        if (timer) clearTimeout(timer);
        return r;
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        throw err;
      });
  }

  function readLocalRecord(slug) {
    try {
      var raw = localStorage.getItem(LOCAL_KEY_PREFIX + slug);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return (parsed && parsed.accountId) ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function writeLocalRecord(slug, rec) {
    try {
      if (rec && rec.accountId) {
        localStorage.setItem(LOCAL_KEY_PREFIX + slug, JSON.stringify(rec));
      } else {
        localStorage.removeItem(LOCAL_KEY_PREFIX + slug);
      }
    } catch (e) {}
  }

  function saveCloudRecord(slug, rec) {
    writeLocalRecord(slug, rec);
    var base = getRtdbBaseUrl();
    if (!base) return Promise.resolve(rec);
    var path = base + '/crowed_connect/' + encodeURIComponent(slug) + '.json';
    if (!rec) {
      return fetchWithTimeout(path, { method: 'DELETE' }).catch(function () {}).then(function () { return null; });
    }
    return fetchWithTimeout(path, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rec)
    }).catch(function () {}).then(function () { return rec; });
  }

  function syncFromCloud() {
    var slug = getActiveSlug();
    var cached = readLocalRecord(slug);
    if (cached && !state.record) {
      state.record = cached;
      updateExternalBadges();
    }
    var base = getRtdbBaseUrl();
    if (!base) return Promise.resolve(state.record);
    return fetchWithTimeout(base + '/crowed_connect/' + encodeURIComponent(slug) + '.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cloudRec) {
        if (cloudRec && cloudRec.accountId) {
          state.record = cloudRec;
          writeLocalRecord(slug, cloudRec);
          updateExternalBadges();
          if (state.isOpen) renderModal();
        }
        return state.record;
      })
      .catch(function () {
        return state.record;
      });
  }

  function getActiveConnectedAccountId() {
    var rec = state.record || readLocalRecord(getActiveSlug());
    if (rec && rec.verifiedByStripe && rec.chargesEnabled && /^acct_[a-zA-Z0-9]{8,40}$/.test(rec.accountId)) {
      return rec.accountId;
    }
    return '';
  }

  function updateExternalBadges() {
    var rec = state.record;
    var isActive = Boolean(rec && rec.verifiedByStripe && rec.chargesEnabled);
    var isPending = Boolean(rec && rec.accountId && !isActive);

    var topDot = document.getElementById('kds-stripe-status-dot');
    var topLbl = document.getElementById('kds-stripe-btn-label');
    if (topDot) {
      topDot.className = 'kds-stripe-dot' + (isActive ? ' is-live' : (isPending ? ' is-pending' : ''));
    }
    if (topLbl) {
      topLbl.textContent = isActive ? 'Stripe Activo' : (isPending ? 'Stripe Pendiente' : 'Conectar Stripe');
    }

    var salesLbl = document.getElementById('sales-stripe-btn-label');
    if (salesLbl) {
      salesLbl.textContent = isActive ? ('Stripe Conectado (' + rec.accountId.slice(0, 10) + '…)') : 'Conectar Banco (Stripe)';
    }

    var payAcctEl = document.getElementById('pay-connect-acct-id');
    if (payAcctEl && isActive) {
      payAcctEl.textContent = rec.accountId;
    }
  }

  function setNotice(msg, tone) {
    state.notice = msg || '';
    state.noticeTone = tone || 'info';
    if (state.isOpen) renderModal();
  }

  function renderModal() {
    var modal = document.getElementById('stripe-connect-modal');
    if (!modal) return;

    var restName = getRestaurantName();
    var slug = getActiveSlug();
    var rec = state.record;
    var isActive = Boolean(rec && rec.verifiedByStripe && rec.chargesEnabled);
    var hasAccount = Boolean(rec && rec.accountId);

    var statusCardHtml = '';
    if (isActive) {
      statusCardHtml =
        '<div class="sc-status-card is-active">' +
          '<div class="sc-status-head">' +
            '<span class="sc-pill is-active">' + CC_SVG.check + '<span>Cuenta activa · Cobros directos</span></span>' +
            '<code class="sc-acct-code">' + esc(rec.accountId) + '</code>' +
          '</div>' +
          '<p class="sc-status-desc">Todos los pagos con tarjeta, Apple Pay y Google Pay de <strong>' + esc(restName) + '</strong> se depositan directamente en la cuenta bancaria registrada en Stripe.</p>' +
          '<div class="sc-caps-grid">' +
            '<div class="sc-cap-box"><span>Cobros con tarjeta</span><strong>Habilitados</strong></div>' +
            '<div class="sc-cap-box"><span>Depósitos a banco</span><strong>' + (rec.payoutsEnabled ? 'Activos' : 'En verificación') + '</strong></div>' +
          '</div>' +
          '<div class="sc-actions-row">' +
            '<button type="button" class="sc-btn is-primary" ' + (state.loading ? 'disabled' : '') + ' onclick="CrowedConnect.startOnboarding()">' +
              '<span>' + (state.loading ? 'Abriendo Stripe...' : 'Actualizar datos en Stripe') + '</span>' + CC_SVG.arrowUpRight +
            '</button>' +
            '<button type="button" class="sc-btn is-ghost" ' + (state.verifying ? 'disabled' : '') + ' onclick="CrowedConnect.verifyNow()">' +
              CC_SVG.refresh + '<span>' + (state.verifying ? 'Verificando...' : 'Verificar') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>';
    } else if (hasAccount) {
      statusCardHtml =
        '<div class="sc-status-card is-pending">' +
          '<div class="sc-status-head">' +
            '<span class="sc-pill is-pending">' + CC_SVG.clock + '<span>Registro en progreso</span></span>' +
            '<code class="sc-acct-code">' + esc(rec.accountId) + '</code>' +
          '</div>' +
          '<p class="sc-status-desc">Ya se creó la cuenta de Stripe para <strong>' + esc(restName) + '</strong>, pero aún falta terminar de ingresar RFC o CLABE bancaria en Stripe para activar los depósitos directos.</p>' +
          '<div class="sc-actions-row">' +
            '<button type="button" class="sc-btn is-primary" ' + (state.loading ? 'disabled' : '') + ' onclick="CrowedConnect.startOnboarding()">' +
              '<span>' + (state.loading ? 'Abriendo Stripe...' : 'Continuar registro en Stripe') + '</span>' + CC_SVG.arrowUpRight +
            '</button>' +
            '<button type="button" class="sc-btn is-ghost" ' + (state.verifying ? 'disabled' : '') + ' onclick="CrowedConnect.verifyNow()">' +
              CC_SVG.refresh + '<span>' + (state.verifying ? 'Verificando...' : 'Ya terminé · Verificar') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>';
    } else {
      statusCardHtml =
        '<div class="sc-status-card">' +
          '<div class="sc-steps">' +
            '<div class="sc-step"><span>1</span><div><strong>Conecta tu restaurante</strong><p>Se abre el formulario seguro oficial de Stripe Connect.</p></div></div>' +
            '<div class="sc-step"><span>2</span><div><strong>Ingresa tu RFC y CLABE bancaria</strong><p>Tus datos fiscales y bancarios quedan protegidos directamente en Stripe.</p></div></div>' +
            '<div class="sc-step"><span>3</span><div><strong>Recibe tus ventas directo en tu banco</strong><p>Cada pedido o apartado de mesa pagado en tu menú cae directo a tu cuenta.</p></div></div>' +
          '</div>' +
          '<label class="sc-field-lbl" for="sc-email-input">Correo del titular del restaurante (opcional)</label>' +
          '<input id="sc-email-input" type="email" class="sc-input" placeholder="administracion@turestaurante.com" value="' + esc(state.emailDraft) + '" oninput="CrowedConnect.setEmailDraft(this.value)" />' +
          '<button type="button" class="sc-btn is-primary is-full" id="btn-start-stripe-connect" ' + (state.loading ? 'disabled' : '') + ' onclick="CrowedConnect.startOnboarding()">' +
            CC_SVG.bank +
            '<span>' + (state.loading ? 'Conectando con Stripe...' : 'Conectar cuenta bancaria con Stripe') + '</span>' +
            CC_SVG.arrowUpRight +
          '</button>' +
        '</div>';
    }

    var noticeHtml = state.notice
      ? '<div class="sc-notice is-' + esc(state.noticeTone || 'info') + '">' + esc(state.notice) + '</div>'
      : '';

    var manualSectionHtml =
      '<div class="sc-manual-wrap">' +
        '<button type="button" class="sc-manual-toggle" onclick="CrowedConnect.toggleManual()">' +
          (state.manualOpen ? 'Ocultar vinculación manual' : '¿Ya tienes un ID de cuenta Stripe (acct_...)? Vincular manualmente') +
        '</button>' +
        (state.manualOpen
          ? '<form class="sc-manual-form" onsubmit="event.preventDefault();CrowedConnect.linkManualAccount();">' +
              '<input id="sc-manual-acct-input" type="text" class="sc-input" placeholder="acct_1Pxyz..." value="' + esc(state.manualAcctDraft) + '" oninput="CrowedConnect.setManualDraft(this.value)" autocomplete="off" />' +
              '<button type="submit" class="sc-btn is-ghost" ' + (state.verifying ? 'disabled' : '') + '>' + (state.verifying ? 'Validando...' : 'Vincular') + '</button>' +
            '</form>'
          : '') +
      '</div>';

    var unlinkHtml = hasAccount
      ? '<div class="sc-unlink-wrap">' +
          (state.confirmUnlink
            ? '<button type="button" class="sc-unlink-btn is-confirm" onclick="CrowedConnect.unlinkAccount(true)">Confirmar desvincular cuenta de este restaurante</button>'
            : '<button type="button" class="sc-unlink-btn" onclick="CrowedConnect.unlinkAccount(false)">Desvincular cuenta Stripe de este restaurante</button>') +
        '</div>'
      : '';

    modal.innerHTML =
      '<div class="sc-head">' +
        '<div class="sc-head-title">' +
          '<span class="sc-kicker">PAGOS DIRECTOS · STRIPE CONNECT</span>' +
          '<h3>Cuenta Bancaria de ' + esc(restName) + '</h3>' +
          '<span class="sc-sub">Identificador del restaurante: <code>' + esc(slug) + '</code></span>' +
        '</div>' +
        '<button type="button" class="sc-close" onclick="CrowedConnect.closeModal()" aria-label="Cerrar">' + CC_SVG.close + '</button>' +
      '</div>' +
      noticeHtml +
      statusCardHtml +
      '<div class="sc-security-foot">' +
        CC_SVG.shield +
        '<span>Crowed nunca almacena números de tarjeta ni tu CLABE bancaria; toda la información sensible vive encriptada directamente en Stripe.</span>' +
      '</div>' +
      manualSectionHtml +
      unlinkHtml;
  }

  function startOnboarding() {
    if (state.loading) return;
    state.loading = true;
    state.notice = '';
    renderModal();

    var slug = getActiveSlug();
    var restName = getRestaurantName();
    var existingId = (state.record && state.record.accountId) ? state.record.accountId : '';

    fetchWithTimeout('/api/connect-onboarding', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tenantId: slug,
        restaurantName: restName,
        email: state.emailDraft.trim(),
        existingAccountId: existingId,
        returnUrl: window.location.href
      })
    })
      .then(function (res) {
        return res.json().catch(function () { return null; }).then(function (data) {
          return { status: res.status, ok: res.ok, data: data };
        });
      })
      .then(function (out) {
        if (out.ok && out.data && out.data.ok && out.data.url && out.data.accountId) {
          var nextRec = Object.assign({}, state.record || {}, {
            accountId: out.data.accountId,
            chargesEnabled: Boolean(state.record && state.record.chargesEnabled),
            payoutsEnabled: Boolean(state.record && state.record.payoutsEnabled),
            detailsSubmitted: Boolean(state.record && state.record.detailsSubmitted),
            verifiedByStripe: Boolean(state.record && state.record.verifiedByStripe),
            updatedAt: Date.now()
          });
          state.record = nextRec;
          saveCloudRecord(slug, nextRec).then(function () {
            window.location.href = out.data.url;
          });
          return;
        }

        state.loading = false;
        if (!out.data || out.status === 404 || (out.data && out.data.code === 'STRIPE_NOT_CONFIGURED')) {
          setNotice(
            'El registro en vivo de Stripe Connect se activa automáticamente al desplegar en Cloudflare Pages con tu STRIPE_SECRET_KEY.',
            'info'
          );
          return;
        }
        setNotice((out.data && out.data.error) || 'No se pudo iniciar el registro en Stripe Connect.', 'error');
      })
      .catch(function () {
        state.loading = false;
        setNotice(
          'En este servidor local no está activo /api/connect-onboarding. Al subir a Cloudflare Pages funcionará directo con Stripe.',
          'info'
        );
      });
  }

  function verifyAccountById(accountId, openModalAfter) {
    var cleanId = String(accountId || '').trim();
    if (!/^acct_[a-zA-Z0-9]{8,40}$/.test(cleanId)) {
      setNotice('Ingresa un ID válido de Stripe que empiece con acct_.', 'error');
      return Promise.resolve(false);
    }

    state.verifying = true;
    if (state.isOpen) renderModal();

    return fetchWithTimeout('/api/connect-status?account_id=' + encodeURIComponent(cleanId))
      .then(function (res) {
        return res.json().catch(function () { return null; }).then(function (data) {
          return { status: res.status, ok: res.ok, data: data };
        });
      })
      .then(function (out) {
        state.verifying = false;
        if (!out.ok || !out.data || !out.data.ok) {
          if (!out.data || out.status === 404 || (out.data && out.data.code === 'STRIPE_NOT_CONFIGURED')) {
            setNotice('La verificación en vivo con Stripe requiere estar desplegado en Cloudflare Pages.', 'info');
          } else {
            setNotice((out.data && out.data.error) || 'No pudimos verificar esa cuenta en Stripe.', 'error');
          }
          if (openModalAfter) window.CrowedConnect.openModal();
          return false;
        }

        var slug = getActiveSlug();
        var updated = {
          accountId: out.data.accountId,
          chargesEnabled: Boolean(out.data.chargesEnabled),
          payoutsEnabled: Boolean(out.data.payoutsEnabled),
          detailsSubmitted: Boolean(out.data.detailsSubmitted),
          businessName: out.data.businessName || '',
          email: out.data.email || '',
          verifiedByStripe: true,
          updatedAt: Date.now()
        };
        state.record = updated;
        state.manualOpen = false;
        state.manualAcctDraft = '';
        return saveCloudRecord(slug, updated).then(function () {
          updateExternalBadges();
          if (updated.chargesEnabled) {
            setNotice('Cuenta verificada y activa. Los pagos de este restaurante ya van directo a su banco.', 'ok');
          } else {
            setNotice('Cuenta vinculada, pero aún faltan datos fiscales o bancarios en Stripe para habilitar cobros.', 'info');
          }
          if (openModalAfter && !state.isOpen) {
            window.CrowedConnect.openModal();
          } else if (state.isOpen) {
            renderModal();
          }
          return true;
        });
      })
      .catch(function () {
        state.verifying = false;
        setNotice('No se pudo conectar con /api/connect-status en este entorno.', 'info');
        if (openModalAfter && !state.isOpen) window.CrowedConnect.openModal();
        return false;
      });
  }

  function handleConnectReturnParams() {
    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (e) {
      return;
    }
    var isReturn = params.get('connect_return') === '1';
    var isRefresh = params.get('connect_refresh') === '1';
    var acct = (params.get('acct') || '').trim();
    if (!isReturn && !isRefresh) return;

    try {
      var cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete('connect_return');
      cleanUrl.searchParams.delete('connect_refresh');
      cleanUrl.searchParams.delete('acct');
      window.history.replaceState({}, '', cleanUrl.toString());
    } catch (e) {}

    var targetAcct = acct || (state.record && state.record.accountId) || '';
    if (targetAcct) {
      verifyAccountById(targetAcct, true);
    } else {
      window.CrowedConnect.openModal();
    }
  }

  window.CrowedConnect = {
    openModal: function () {
      var ov = document.getElementById('stripe-connect-overlay');
      var md = document.getElementById('stripe-connect-modal');
      if (!ov || !md) return;
      state.confirmUnlink = false;
      renderModal();
      ov.classList.remove('hidden');
      md.classList.remove('hidden');
      void md.offsetWidth;
      ov.classList.add('open');
      md.classList.add('open');
      state.isOpen = true;
      syncFromCloud();
    },

    closeModal: function () {
      var ov = document.getElementById('stripe-connect-overlay');
      var md = document.getElementById('stripe-connect-modal');
      if (!ov || !md) return;
      ov.classList.remove('open');
      md.classList.remove('open');
      state.isOpen = false;
      state.confirmUnlink = false;
      setTimeout(function () {
        if (!state.isOpen) {
          ov.classList.add('hidden');
          md.classList.add('hidden');
        }
      }, 220);
    },

    setEmailDraft: function (val) {
      state.emailDraft = String(val || '');
    },

    toggleManual: function () {
      state.manualOpen = !state.manualOpen;
      renderModal();
    },

    setManualDraft: function (val) {
      state.manualAcctDraft = String(val || '');
    },

    linkManualAccount: function () {
      var inp = document.getElementById('sc-manual-acct-input');
      var val = inp ? inp.value.trim() : state.manualAcctDraft.trim();
      verifyAccountById(val, false);
    },

    startOnboarding: startOnboarding,

    verifyNow: function () {
      if (state.record && state.record.accountId) {
        verifyAccountById(state.record.accountId, false);
      }
    },

    unlinkAccount: function (confirmed) {
      if (!confirmed) {
        state.confirmUnlink = true;
        renderModal();
        return;
      }
      var slug = getActiveSlug();
      state.record = null;
      state.confirmUnlink = false;
      saveCloudRecord(slug, null).then(function () {
        updateExternalBadges();
        setNotice('Cuenta de Stripe desvinculada de este restaurante.', 'info');
      });
    },

    getActiveConnectedAccountId: getActiveConnectedAccountId,
    getRecord: function () { return state.record; },
    sync: syncFromCloud
  };

  function bootConnect() {
    syncFromCloud();
    handleConnectReturnParams();
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && state.isOpen) {
        window.CrowedConnect.closeModal();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootConnect);
  } else {
    bootConnect();
  }
})();
