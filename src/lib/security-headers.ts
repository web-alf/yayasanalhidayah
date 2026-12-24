// Security headers for every response the Worker renders (SSR HTML, API, feeds).
// Cloudflare applies public/_headers ONLY to static assets, so SSR responses must
// set these in middleware. Keep both in sync: security-headers.test.ts fails if
// the values here and in public/_headers differ.
// HSTS has no includeSubDomains on purpose: other subdomains (donasi) are separate sites.
// No Content-Security-Policy on purpose: it blocked ad pixels loaded through GTM.

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()',
};
