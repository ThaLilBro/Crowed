// Cloudflare Pages Function: POST /api/create-checkout
// Crea una sesión real de Stripe Checkout (MXN) para pedidos y depósitos de mesa.
// Requiere variable de entorno STRIPE_SECRET_KEY en Cloudflare Pages.

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      ...CORS_HEADERS,
    },
  });
}

function isValidConnectedAccountId(id) {
  return /^acct_[a-zA-Z0-9]{8,40}$/.test(String(id || '').trim());
}

function computePlatformFeeCents(totalCents, env) {
  if (!env || totalCents <= 0) return 0;
  const pct = Math.max(0, Math.min(50, Number(env.CROWED_FEE_PERCENT) || 0));
  const fixedMxn = Math.max(0, Number(env.CROWED_FEE_FIXED_MXN) || 0);
  const fee = Math.round((totalCents * pct) / 100) + Math.round(fixedMxn * 100);
  return Math.max(0, Math.min(Math.floor(totalCents * 0.5), fee));
}

function sanitizeReturnUrl(rawUrl, fallbackOrigin, tenantId) {
  let base;
  try {
    base = new URL(rawUrl || fallbackOrigin);
  } catch (e) {
    base = new URL(fallbackOrigin || 'https://crowed.app/');
  }
  base.searchParams.delete('stripe_status');
  base.searchParams.delete('session_id');
  base.searchParams.delete('stripe_acct');
  if (tenantId && !base.searchParams.get('restaurante') && !base.searchParams.get('r')) {
    const host = (base.hostname || '').toLowerCase();
    if (!host.startsWith(`${tenantId}.`)) {
      base.searchParams.set('restaurante', tenantId);
    }
  }
  return base;
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost(context) {
  const secretKey = String((context.env && context.env.STRIPE_SECRET_KEY) || '').trim();
  if (!secretKey) {
    return jsonResponse(
      {
        ok: false,
        code: 'STRIPE_NOT_CONFIGURED',
        error: 'Agrega STRIPE_SECRET_KEY en Cloudflare Pages -> Settings -> Environment variables.',
      },
      503
    );
  }

  let body;
  try {
    body = await context.request.json();
  } catch (e) {
    return jsonResponse({ ok: false, error: 'Solicitud JSON inválida.' }, 400);
  }

  const mode = String(body.mode || 'prepay_order').slice(0, 40);
  const tenantId = String(body.tenantId || 'escandon').toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'escandon';
  const restaurantName = String(body.restaurantName || 'Escandón').trim().slice(0, 80) || 'Escandón';
  const table = String(body.table || '').trim().slice(0, 60);
  const guestName = String(body.guestName || '').trim().slice(0, 60);
  const subtotal = Math.max(0, Number(body.subtotal) || 0);
  const deliveryFee = Math.max(0, Number(body.deliveryFee) || 0);
  const tipAmount = Math.max(0, Number(body.tipAmount) || 0);
  const items = Array.isArray(body.items) ? body.items : [];

  const params = new URLSearchParams();
  params.set('mode', 'payment');
  params.set('locale', 'es-419');

  let lineIndex = 0;
  let totalCents = 0;

  const pushLine = (name, unitAmountCents, qty = 1, description = '') => {
    const cents = Math.round(Number(unitAmountCents) || 0);
    const q = Math.max(1, Math.min(99, Math.round(Number(qty) || 1)));
    if (cents <= 0) return;
    params.set(`line_items[${lineIndex}][price_data][currency]`, 'mxn');
    params.set(`line_items[${lineIndex}][price_data][product_data][name]`, String(name).slice(0, 120));
    if (description) {
      params.set(`line_items[${lineIndex}][price_data][product_data][description]`, String(description).slice(0, 180));
    }
    params.set(`line_items[${lineIndex}][price_data][unit_amount]`, String(cents));
    params.set(`line_items[${lineIndex}][quantity]`, String(q));
    totalCents += cents * q;
    lineIndex += 1;
  };

  if (items.length > 0 && mode !== 'pay_mine' && mode !== 'pay_table' && mode !== 'pay_subgroup') {
    for (const it of items.slice(0, 40)) {
      const unitCents = Math.round((Number(it.price) || 0) * 100);
      const qty = Math.max(1, Math.round(Number(it.qty) || 1));
      if (unitCents > 0) {
        pushLine(it.name || 'Platillo', unitCents, qty);
      }
    }
  }

  if (lineIndex === 0 && subtotal > 0) {
    const isReservation = mode === 'prepay_reservation';
    const label = isReservation
      ? `Depósito de mesa · ${restaurantName}`
      : `Consumo en ${restaurantName}${table ? ` (${table})` : ''}`;
    const desc = isReservation
      ? `Apartado de mesa${table ? ` · ${table}` : ''}${guestName ? ` · ${guestName}` : ''}`
      : (guestName ? `Comensal: ${guestName}` : 'Pago seguro con Crowed');
    pushLine(label, Math.round(subtotal * 100), 1, desc);
  }

  if (deliveryFee > 0) {
    pushLine('Envío a domicilio', Math.round(deliveryFee * 100), 1, `Entrega de ${restaurantName}`);
  }

  if (tipAmount > 0) {
    pushLine('Propina para el equipo', Math.round(tipAmount * 100), 1, `Gracias por apoyar a ${restaurantName}`);
  }

  // Mínimo oficial de Stripe en MXN ($10.00 MXN = 1000 centavos)
  if (totalCents < 1000) {
    return jsonResponse(
      { ok: false, error: 'El monto mínimo para pagar con Stripe es de $10.00 MXN.' },
      400
    );
  }

  const reqOrigin = new URL(context.request.url).origin;
  const connectedAccountId = isValidConnectedAccountId(body.connectedAccountId)
    ? String(body.connectedAccountId).trim()
    : '';

  const successUrl = sanitizeReturnUrl(body.returnUrl, reqOrigin, tenantId);
  successUrl.searchParams.set('stripe_status', 'success');
  if (connectedAccountId) {
    successUrl.searchParams.set('stripe_acct', connectedAccountId);
  }
  // Stripe requiere el marcador literal {CHECKOUT_SESSION_ID} sin codificar
  const successHref = `${successUrl.toString()}&session_id={CHECKOUT_SESSION_ID}`;

  const cancelUrl = sanitizeReturnUrl(body.returnUrl, reqOrigin, tenantId);
  cancelUrl.searchParams.set('stripe_status', 'cancel');

  params.set('success_url', successHref);
  params.set('cancel_url', cancelUrl.toString());
  params.set('metadata[app]', 'crowed');
  params.set('metadata[tenantId]', tenantId);
  params.set('metadata[mode]', mode);
  if (table) params.set('metadata[table]', table);
  if (guestName) params.set('metadata[guestName]', guestName);

  if (connectedAccountId) {
    const feeCents = computePlatformFeeCents(totalCents, context.env);
    if (feeCents > 0) {
      params.set('payment_intent_data[application_fee_amount]', String(feeCents));
    }
  }

  const stripeHeaders = {
    Authorization: `Bearer ${secretKey}`,
    'Content-Type': 'application/x-www-form-urlencoded',
  };
  if (connectedAccountId) {
    stripeHeaders['Stripe-Account'] = connectedAccountId;
  }

  try {
    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: stripeHeaders,
      body: params.toString(),
    });

    const data = await stripeRes.json();
    if (!stripeRes.ok || !data || !data.url) {
      const msg = (data && data.error && data.error.message) || 'Stripe no pudo crear la sesión de pago.';
      return jsonResponse({ ok: false, error: msg }, stripeRes.status || 502);
    }

    return jsonResponse({
      ok: true,
      id: data.id,
      url: data.url,
      livemode: Boolean(data.livemode),
      connectedAccountId: connectedAccountId || null,
    });
  } catch (err) {
    return jsonResponse(
      { ok: false, error: 'Error de conexión con Stripe. Intenta nuevamente.' },
      502
    );
  }
}
