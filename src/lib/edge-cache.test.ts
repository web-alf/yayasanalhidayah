import { expect, setSystemTime, test } from 'bun:test';
import { edgeCacheKey, withEdgeCache } from './edge-cache';

const key = (path: string, init?: RequestInit) => edgeCacheKey(new Request(`https://yayasanalhidayah.com${path}`, init), 'b1');

test('only anonymous article pages are cached; ad parameters share one entry', () => {
  expect(key('/artikel/a?utm_source=fb&fbclid=1')).toBe(key('/artikel/a'));
  expect(key('/artikel/a/')).toBe(key('/artikel/a'));
  expect(key('/artikel?category=kafarat')).not.toBe(key('/artikel?category=ramadhan'));
  for (const path of ['/', '/admin', '/api/users/create', '/artikel?q=zakat']) expect(key(path)).toBeNull();
  expect(key('/artikel/a', { method: 'POST' })).toBeNull();
  expect(key('/artikel/a', { headers: { cookie: 'x=1; sb-abc-auth-token=t' } })).toBeNull();
});

test('stored page is served, refreshed in the background, and removed when gone', async () => {
  const map = new Map<string, Response>();
  const cache = {
    match: async (k: string) => map.get(k)?.clone(),
    put: async (k: string, r: Response) => { map.set(k, r); },
    delete: async (k: string) => map.delete(k),
  } as unknown as Cache;
  const jobs: Promise<unknown>[] = [];
  const get = async (body: string, status = 200) => {
    const r = await withEdgeCache(cache, 'k', async () => new Response(body, { status }), (p) => { jobs.push(p); });
    const text = await r.text();
    await Promise.all(jobs);
    return [r.headers.get('X-Edge-Cache'), text];
  };
  const start = Date.now();
  try {
    expect(await get('v1')).toEqual(['MISS', 'v1']);
    expect(await get('v2')).toEqual(['HIT', 'v1']);
    setSystemTime(new Date(start + 61_000));
    expect(await get('v2')).toEqual(['STALE', 'v1']);
    expect(await get('v3')).toEqual(['HIT', 'v2']);
    setSystemTime(new Date(start + 200_000));
    expect(await get('gone', 404)).toEqual(['STALE', 'v2']);
    expect(await get('gone', 404)).toEqual(['MISS', 'gone']);
    expect(map.size).toBe(0);
  } finally { setSystemTime(); }
});
