export async function onRequest(context) {
  const url = new URL(context.request.url);
  const targetUrl = 'https://crowedapp.firebaseapp.com' + url.pathname + url.search;

  const headers = new Headers(context.request.headers);
  headers.set('Host', 'crowedapp.firebaseapp.com');

  const init = {
    method: context.request.method,
    headers,
    redirect: 'manual'
  };

  if (context.request.method !== 'GET' && context.request.method !== 'HEAD') {
    init.body = context.request.body;
  }

  const upstream = await fetch(targetUrl, init);
  const respHeaders = new Headers(upstream.headers);
  respHeaders.delete('content-security-policy');
  respHeaders.delete('x-frame-options');

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: respHeaders
  });
}
