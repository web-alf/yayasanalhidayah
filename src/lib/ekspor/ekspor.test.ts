import { describe, expect, mock, test } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { strFromU8, unzipSync } from 'fflate';
import { kutip } from './sql';
import { bolehEkspor, TABEL_EKSPOR } from './tabel';
import { buatEkspor } from './unduh';

const isi: Record<string, any[]> = {
  articles: Array.from({ length: 1500 }, (_, i) => ({ id: `a${i}`, title: `It's $ekspor$ ${i}` })),
};
const berkas: Record<string, string> = { '2026/a.webp': 'gambar', 'b.svg': '<svg onload="x"/>' };
let logError: unknown = null;
const log: any[] = [];

const admin = {
  from: (t: string) => ({
    insert: async (row: any) => { log.push(row); return { error: logError }; },
    select() { return this; },
    order() { return this; },
    // Server cap below the requested page size, like PostgREST max-rows.
    range: async (from: number, to: number) => ({ data: (isi[t] ?? []).slice(from, Math.min(to + 1, from + 400)), count: (isi[t] ?? []).length, error: null }),
  }),
  auth: { admin: { listUsers: async () => ({ data: { total: 1, users: [{ id: 'u1', email: 'a@b.c', created_at: 'x', app_metadata: {}, user_metadata: {}, encrypted_password: 'HASH' }] }, error: null }) } },
  storage: {
    listBuckets: async () => ({ data: [{ id: 'media', public: true }], error: null }),
    from: () => ({
      list: async (p: string) => ({ data: p === '' ? [{ name: '2026', id: null }, { name: 'b.svg', id: '1' }, { name: 'hilang.png', id: '3' }] : [{ name: 'a.webp', id: '2' }], error: null }),
      download: async (p: string) => berkas[p] ? { data: new Blob([berkas[p]], { type: 'image/svg+xml' }), error: null } : { data: null, error: {} },
    }),
  },
};
mock.module('cloudflare:workers', () => ({ env: { PUBLIC_SUPABASE_URL: 'https://lama.supabase.co' } }));
mock.module('@/lib/supabase/admin', () => ({ createSupabaseAdmin: () => admin }));
const { GET, POST } = await import('@/pages/api/export');

const panggil = (role: string | null) => async (path: string, init?: RequestInit) => {
  const ctx = { url: new URL(path, 'https://x.test'), locals: { user: role ? { id: 'u1' } : null, role } } as any;
  return (init?.method === 'POST' ? POST(ctx) : GET(ctx)) as Promise<Response>;
};

describe('ekspor data', () => {
  test('lists every table the migrations create', () => {
    const dir = `${import.meta.dir}/../../../supabase/migrations`;
    const sql = readdirSync(dir).map((f) => readFileSync(`${dir}/${f}`, 'utf8')).join('\n');
    const dibuat = [...sql.matchAll(/^create table (?:if not exists )?public\.(\w+)/gim)].map((m) => m[1]);
    expect(TABEL_EKSPOR.map((t) => t.name).sort()).toEqual([...new Set(dibuat)].sort());
  });

  test('only owner and super admin get in', async () => {
    expect(['super_admin', 'owner', 'admin', 'editor', null].map(bolehEkspor)).toEqual([true, true, false, false, false]);
    for (const role of ['admin', 'editor', null]) {
      for (const p of ['/api/export?table=profiles', '/api/export?table=auth_users', '/api/export?bucket=docs', '/api/export?bucket=docs&path=b.svg']) {
        expect((await panggil(role)(p)).status).toBe(403);
      }
      expect((await panggil(role)('/api/export', { method: 'POST' })).status).toBe(403);
    }
    expect(log).toHaveLength(0);
  });

  test('refuses unknown tables, and stops when the export cannot be logged', async () => {
    expect((await panggil('owner')('/api/export?table=pg_shadow')).status).toBe(400);
    expect((await panggil('owner')('/api/export')).status).toBe(400);
    logError = {};
    expect((await panggil('owner')('/api/export', { method: 'POST' })).status).toBe(500);
    logError = null;
  });

  test('files are sent as downloads, never as a page, and never cached', async () => {
    const h = (await panggil('owner')('/api/export?bucket=media&path=b.svg')).headers;
    expect(h.get('content-type')).toBe('application/octet-stream');
    expect(h.get('content-disposition')).toBe('attachment');
    expect(h.get('cache-control')).toBe('private, no-store');
  });

  test('ZIP holds all rows and files, reports missing files, has no password hash', async () => {
    const h = await buatEkspor(panggil('owner'), () => {});
    const zip = unzipSync(new Uint8Array(await h.blob.arrayBuffer()));
    expect(JSON.parse(strFromU8(zip['data/articles.json']))).toEqual(isi.articles);
    expect(strFromU8(zip['storage/media/2026/a.webp'])).toBe('gambar');
    expect([h.baris, h.berkas, h.gagal]).toEqual([1500, 2, ['media/hilang.png']]);
    expect(JSON.parse(strFromU8(zip['ringkasan.json'])).berkas_gagal).toEqual(['media/hilang.png']);
    for (const f of Object.values(zip)) expect(strFromU8(f)).not.toContain('HASH');
    expect(log.at(-1).entity_type).toBe('ekspor');
  }, 15_000);

  test('quoting survives text that contains the tag', () => {
    expect(kutip("a $ekspor$ b'")).toBe("$ekspor1$a $ekspor$ b'$ekspor1$");
  });
});
