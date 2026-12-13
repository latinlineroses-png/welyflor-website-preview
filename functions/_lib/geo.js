// Visitor country for the default language and the WhatsApp contact (replaces geo.php).
// Cloudflare already knows it: request.cf.country (also sent as the CF-IPCountry header). Nothing is logged or stored.
export function countryOf(request) {
  const raw = (request.cf && request.cf.country) || request.headers.get('CF-IPCountry') || '';
  const c = String(raw).trim().toUpperCase();
  return /^[A-Z]{2}$/.test(c) && c !== 'XX' && c !== 'T1' ? c : null; // XX = unknown, T1 = Tor
}
export function handleGeo(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  return new Response(JSON.stringify({ country: countryOf(request) }), { headers: {
    'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' } });
}
