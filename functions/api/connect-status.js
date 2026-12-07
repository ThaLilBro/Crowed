// Cloudflare Pages Function: GET /api/connect-status?account_id=acct_...
// Consulta el estado real de la cuenta conectada del restaurante en Stripe Connect.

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
  const accountId = String(reqUrl.searchParams.get('account_id') || '').trim();
  if (!/^acct_[a-zA-Z0-9]{8,40}$/.test(accountId)) {
    return jsonResponse({ ok: false, error: 'Identificador de cuenta Stripe inválido.' }, 400);
  }

  try {
    const stripeRes = await fetch(`https://api.stripe.com/v1/accounts/${encodeURIComponent(accountId)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${secretKey}`,
      },
    });

    const data = await stripeRes.json();
    if (!stripeRes.ok || !data || !data.id) {
      const msg = (data && data.error && data.error.message) || 'No se encontró esa cuenta conectada en Stripe.';
      return jsonResponse({ ok: false, error: msg }, stripeRes.status || 404);
    }

    return jsonResponse({
      ok: true,
      accountId: data.id,
      chargesEnabled: Boolean(data.charges_enabled),
      payoutsEnabled: Boolean(data.payouts_enabled),
      detailsSubmitted: Boolean(data.details_submitted),
      businessName: (data.business_profile && data.business_profile.name) || (data.settings && data.settings.dashboard && data.settings.dashboard.display_name) || '',
      email: data.email || '',
      country: data.country || 'MX',
    });
  } catch (err) {
    return jsonResponse(
      { ok: false, error: 'Error al consultar el estado de Stripe Connect.' },
      502
    );
  }
}
