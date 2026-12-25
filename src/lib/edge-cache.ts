// Article HTML in Cloudflare's cache. A Worker response is not cached by its
// Cache-Control header alone, so this uses the Cache API. Entries belong to one
// build: old HTML points at asset files that the next deploy removes.
// (The Cache API does nothing on *.workers.dev, so previews always render.)

const FRESH_MS = 60_000;
const KEEP_SECONDS = 86_400;
const PARAMS = ['category', 'page', 'tag'];

/** Cache key for a public article page; null when the response must be rendered. */
export function edgeCacheKey(request: Request, build: string): string | null {
  const url = new URL(request.url);
  if (request.method !== 'GET' || !/^\/artikel(\/[^/]+)?\/?$/.test(url.pathname)) return null;
  // Signed-in visitors and searches are always rendered.
  if (/(^|;\s*)sb-/.test(request.headers.get('cookie') ?? '') || url.searchParams.has('q')) return null;
  const key = new URL(url.pathname.replace(/\/$/, ''), url.origin);
  // Ad parameters (utm_*, fbclid, gclid) do not change the page.
  for (const name of PARAMS) {
    const value = url.searchParams.get(name);
    if (value) key.searchParams.set(name, value);
  }
  key.searchParams.set('build', build);
  return key.href;
}

/**
 * Serves the stored page at once. After a minute it is also rendered again in the
 * background, so an edit shows from the second visit on. A page that is gone or
 * redirected is removed.
 */
export async function withEdgeCache(
  cache: Cache,
  key: string,
  render: () => Promise<Response>,
  waitUntil: (p: Promise<unknown>) => void,
): Promise<Response> {
  const store = async (response: Response) => {
    if (response.status !== 200 || response.headers.has('set-cookie')) {
      await response.body?.cancel();
      await cache.delete(key);
      return;
    }
    const copy = new Response(response.body, response);
    copy.headers.set('Cache-Control', `public, max-age=${KEEP_SECONDS}`);
    copy.headers.set('X-Stored-At', String(Date.now()));
    await cache.put(key, copy);
  };
  const reply = (response: Response, state: string) => {
    const out = new Response(response.body, response);
    out.headers.delete('X-Stored-At');
    out.headers.delete('Age');
    if (out.status === 200) out.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    out.headers.set('X-Edge-Cache', state);
    return out;
  };

  const hit = await cache.match(key).catch(() => undefined);
  if (hit) {
    const stale = Date.now() - Number(hit.headers.get('X-Stored-At')) > FRESH_MS;
    if (stale) waitUntil(render().then(store).catch(() => {}));
    return reply(hit, stale ? 'STALE' : 'HIT');
  }
  const response = await render();
  if (response.status === 200) waitUntil(store(response.clone()).catch(() => {}));
  return reply(response, 'MISS');
}
