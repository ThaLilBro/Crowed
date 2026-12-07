// Cloudflare Pages Function: GET /api/verify-checkout?session_id=cs_...
// Verifica directamente con Stripe que la sesión de Checkout fue pagada.

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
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

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet(context) {
  const secretKey = String((context.env && context.env.STRIPE_SECRET_KEY) || '').trim();
  if (!secretKey) {
    return jsonResponse(
      {
        ok: false,
        code: 'STRIPE_NOT_CONFIGURED',
        error: 'STRIPE_SECRET_KEY no está configurada en Cloudflare Pages.',
      },
      503
    );
  }

  const reqUrl = new URL(context.request.url);
  const sessionId = String(reqUrl.searchParams.get('session_id') || '').trim();
  const accountId = String(reqUrl.searchParams.get('account_id') || '').trim();
  if (!/^cs_(test|live)_[a-zA-Z0-9_]+$/.test(sessionId)) {
    return jsonResponse({ ok: false, error: 'Identificador de sesión inválido.' }, 400);
  }
  if (accountId && !/^acct_[a-zA-Z0-9]{8,40}$/.test(accountId)) {
    return jsonResponse({ ok: false, error: 'Identificador de cuenta conectada inválido.' }, 400);
  }

  const stripeHeaders = {
    Authorization: `Bearer ${secretKey}`,
  };
  if (accountId) {
    stripeHeaders['Stripe-Account'] = accountId;
  }

  try {
    const stripeRes = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      method: 'GET',
      headers: stripeHeaders,
    });

    const data = await stripeRes.json();
    if (!stripeRes.ok || !data) {
      const msg = (data && data.error && data.error.message) || 'No se pudo verificar el pago en Stripe.';
      return jsonResponse({ ok: false, error: msg }, stripeRes.status || 502);
    }

    return jsonResponse({
      ok: true,
      paid: data.payment_status === 'paid',
      status: data.status || '',
      paymentStatus: data.payment_status || '',
      amountTotal: (Number(data.amount_total) || 0) / 100,
      currency: data.currency || 'mxn',
      paymentIntent: data.payment_intent || data.id,
      livemode: Boolean(data.livemode),
      metadata: data.metadata || {},
    });
  } catch (err) {
    return jsonResponse(
      { ok: false, error: 'Error al consultar Stripe para verificar el pago.' },
      502
    );
  }
}
