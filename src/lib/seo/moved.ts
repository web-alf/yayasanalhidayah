// Pages whose address changed in code. Middleware answers the old path with a
// 301 (query string kept, so ad UTMs survive). The admin's own redirects live in
// the `redirections` table.
const MOVED: Record<string, string> = {
  '/privacy-police': '/kebijakan-privasi',
  '/privacy-policy': '/kebijakan-privasi',
  '/youtube-aksi-baik-alhidayah': '/kalkulator-kafarat',
};

/** New path for a moved page, or null. A trailing slash is ignored. */
export function movedPath(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, '');
  return Object.hasOwn(MOVED, path) ? MOVED[path] : null;
}
