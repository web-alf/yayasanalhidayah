const APEX_HOST = 'yayasanalhidayah.com';

/**
 * Canonical https/non-www URL for a production request, or null when the URL is
 * already canonical. Other hosts (localhost, *.workers.dev) are left alone.
 * Static assets never reach the Worker: Cloudflare edge rules cover those.
 */
export function canonicalRedirect(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  if (url.hostname !== APEX_HOST && url.hostname !== `www.${APEX_HOST}`) return null;
  if (url.hostname === APEX_HOST && url.protocol === 'https:') return null;
  url.protocol = 'https:';
  url.hostname = APEX_HOST;
  url.port = '';
  return url.href;
}
