<?php
// Visitor country for the default language and the WhatsApp contact (owner 2026-11-30).
// The site runs behind Cloudflare, which sends CF-IPCountry; a few other CDN headers are accepted too.
// Returns {"country":"PL"} or {"country":null}. Nothing is logged or stored.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');

$country = null;
foreach (['HTTP_CF_IPCOUNTRY', 'HTTP_X_VERCEL_IP_COUNTRY', 'HTTP_CLOUDFRONT_VIEWER_COUNTRY', 'HTTP_X_COUNTRY_CODE', 'HTTP_X_APPENGINE_COUNTRY', 'GEOIP_COUNTRY_CODE'] as $h) {
  $c = strtoupper(trim((string)($_SERVER[$h] ?? '')));
  if (preg_match('/^[A-Z]{2}$/', $c) && $c !== 'XX' && $c !== 'T1') { $country = $c; break; } // XX = unknown, T1 = Tor
}
echo json_encode(['country' => $country]);
