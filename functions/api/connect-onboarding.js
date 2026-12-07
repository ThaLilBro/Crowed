// Cloudflare Pages Function: POST /api/connect-onboarding
// Crea (o reutiliza) una cuenta Stripe Connect Standard (MX) para un restaurante
// y genera el enlace oficial de onboarding para que el dueño configure su RFC y CLABE.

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

function isValidAccountId(id) {
  return /^acct_[a-zA-Z0-9]{8,40}$/.test(String(id || '').trim());
}

function buildKitchenReturnUrl(rawReturnUrl, fallbackOrigin, tenantId, accountId, isRefresh) {
  let u;
  try {
    u = new URL(rawReturnUrl || fallbackOrigin);
  } catch (e) {
    u = new URL(fallbackOrigin || 'https://crowed.app/');
  }
  u.searchParams.set('vista', 'cocina');
  if (tenantId && !u.searchParams.get('restaurante') && !u.searchParams.get('r')) {
    const host = (u.hostname || '').toLowerCase();
    if (!host.startsWith(`${tenantId}.`)) {
      u.searchParams.set('restaurante', tenantId);
    }
  }
  u.searchParams.delete('connect_return');
  u.searchParams.delete('connect_refresh');
  u.searchParams.set(isRefresh ? 'connect_refresh' : 'connect_return', '1');
  u.searchParams.set('acct', accountId);
  return u.toString();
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
        error: 'Configura STRIPE_SECRET_KEY en Cloudflare Pages -> Settings -> Variables and secrets.',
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

  const tenantId = String(body.tenantId || 'escandon').toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'escandon';
  const restaurantName = String(body.restaurantName || 'Restaurante Crowed').trim().slice(0, 80) || 'Restaurante Crowed';
  const email = String(body.email || '').trim().slice(0, 120);
  const country = String(body.country || 'MX').trim().toUpperCase().slice(0, 2) || 'MX';
  let accountId = isValidAccountId(body.existingAccountId) ? String(body.existingAccountId).trim() : '';

  try {
    // 1. Si el restaurante aún no tiene cuenta conectada en Stripe, crear una cuenta Standard
    if (!accountId) {
      const createParams = new URLSearchParams();
      createParams.set('type', 'standard');
      createParams.set('country', country);
      createParams.set('business_profile[name]', restaurantName);
      createParams.set('metadata[app]', 'crowed');
      createParams.set('metadata[tenantId]', tenantId);
      if (email && email.includes('@')) {
        createParams.set('email', email);
      }

      const accRes = await fetch('https://api.stripe.com/v1/accounts', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${secretKey}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: createParams.toString(),
      });

      const accData = await accRes.json();
      if (!accRes.ok || !accData || !accData.id) {
        const msg = (accData && accData.error && accData.error.message) || 'No se pudo crear la cuenta conectada en Stripe. Verifica que Stripe Connect esté activado en tu Dashboard.';
        return jsonResponse({ ok: false, error: msg }, accRes.status || 502);
      }
      accountId = accData.id;
    }

    // 2. Generar el enlace seguro de Onboarding de Stripe Connect
    const reqOrigin = new URL(context.request.url).origin;
    const returnUrl = buildKitchenReturnUrl(body.returnUrl, reqOrigin, tenantId, accountId, false);
    const refreshUrl = buildKitchenReturnUrl(body.returnUrl, reqOrigin, tenantId, accountId, true);

    const linkParams = new URLSearchParams();
    linkParams.set('account', accountId);
    linkParams.set('type', 'account_onboarding');
    linkParams.set('return_url', returnUrl);
    linkParams.set('refresh_url', refreshUrl);

    const linkRes = await fetch('https://api.stripe.com/v1/account_links', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: linkParams.toString(),
    });

    const linkData = await linkRes.json();
    if (!linkRes.ok || !linkData || !linkData.url) {
      const msg = (linkData && linkData.error && linkData.error.message) || 'No se pudo generar el enlace de registro de Stripe Connect.';
      return jsonResponse({ ok: false, error: msg }, linkRes.status || 502);
    }

    return jsonResponse({
      ok: true,
      accountId,
      url: linkData.url,
    });
  } catch (err) {
    return jsonResponse(
      { ok: false, error: 'Error de conexión con Stripe Connect. Intenta nuevamente.' },
      502
    );
  }
}
