export const prerender = false;
import type { APIRoute } from 'astro';
import { z } from 'zod';
import { badRequest, forbidden, json, serverError } from '@/lib/api';
import { createSupabaseAdmin } from '@/lib/supabase/admin';
import { resolveEnv } from '@/lib/supabase/env';
import { workerEnv } from '@/lib/supabase/runtime-env';
import { bolehEkspor, TABEL_AKUN, TABEL_EKSPOR } from '@/lib/ekspor/tabel';

// Full data export for moving to another project. Owner and super admin only, by login
// session: there is deliberately no token, because one leaked token would give away
// the whole database. The admin page /admin/ekspor calls this and builds the ZIP.
//   POST                           record the export, list tables and buckets
//   GET ?table=articles&from=0     rows, page by page
//   GET ?bucket=media&prefix=2026  files and folders
//   GET ?bucket=media&path=a.webp  one file

const PER_PAGE = 1000;
const PER_LIST = 100;
const PRIVATE = { 'cache-control': 'private, no-store' };

const query = z.object({
  table: z.string().optional(),
  bucket: z.string().max(100).optional(),
  prefix: z.string().max(1000).default(''),
  path: z.string().min(1).max(1000).optional(),
  from: z.coerce.number().int().min(0).default(0),
});

export const POST: APIRoute = async ({ locals }) => {
  if (!locals.user || !bolehEkspor(locals.role)) return forbidden('Hanya owner dan super admin yang bisa mengekspor data');
  const env = workerEnv();
  const admin = createSupabaseAdmin(env);

  // No audit row, no export. 'create' because activity_log only allows a fixed set of actions.
  const { error: logError } = await (admin as any).from('activity_log').insert({
    actor_id: locals.user.id, action: 'create', entity_type: 'ekspor', summary: 'mengekspor semua data website',
  });
  if (logError) return serverError('Gagal mencatat ekspor');

  const { data: buckets, error } = await admin.storage.listBuckets();
  if (error) return serverError('Gagal membaca Storage');
  return json({
    ok: true,
    source: resolveEnv(env).SUPABASE_URL,
    tables: TABEL_EKSPOR.map((t) => t.name),
    buckets: buckets.map((b) => ({ id: b.id, public: b.public })),
  }, 200, PRIVATE);
};

export const GET: APIRoute = async ({ url, locals }) => {
  if (!locals.user || !bolehEkspor(locals.role)) return forbidden('Hanya owner dan super admin yang bisa mengekspor data');
  const parsed = query.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) return badRequest('Permintaan tidak valid');
  const { table, bucket, prefix, path, from } = parsed.data;
  const admin = createSupabaseAdmin(workerEnv());

  if (table === TABEL_AKUN) {
    const { data, error } = await admin.auth.admin.listUsers({ page: Math.floor(from / PER_PAGE) + 1, perPage: PER_PAGE });
    if (error) return serverError('Gagal membaca akun');
    const rows = data.users.map((u) => ({
      id: u.id, email: u.email ?? '', email_confirmed_at: u.email_confirmed_at ?? null, created_at: u.created_at,
      app_metadata: u.app_metadata, user_metadata: u.user_metadata,
    }));
    return json({ ok: true, rows, total: Math.max(data.total ?? 0, from + rows.length) }, 200, PRIVATE);
  }

  if (table) {
    const t = TABEL_EKSPOR.find((x) => x.name === table);
    if (!t) return badRequest('Tabel tidak dikenal');
    let q = (admin as any).from(t.name).select('*', { count: 'exact' });
    for (const k of t.key) q = q.order(k);
    const { data, count, error } = await q.range(from, from + PER_PAGE - 1);
    if (error) return serverError(`Gagal membaca tabel ${t.name}`);
    return json({ ok: true, rows: data, total: count }, 200, PRIVATE);
  }

  if (bucket && path) {
    const { data, error } = await admin.storage.from(bucket).download(path);
    if (error) return serverError('Gagal mengambil berkas');
    // Always a download: an uploaded SVG or HTML must never run on this origin.
    return new Response(data, {
      headers: { ...PRIVATE, 'content-type': 'application/octet-stream', 'content-disposition': 'attachment' },
    });
  }

  if (bucket) {
    const { data, error } = await admin.storage.from(bucket)
      .list(prefix, { limit: PER_LIST, offset: from, sortBy: { column: 'name', order: 'asc' } });
    if (error) return serverError('Gagal membaca daftar berkas');
    const full = (name: string) => (prefix ? `${prefix}/${name}` : name);
    return json({
      ok: true,
      files: data.filter((f) => f.id).map((f) => full(f.name)),
      folders: data.filter((f) => !f.id).map((f) => full(f.name)), // folders have no id
      next: data.length === PER_LIST ? from + PER_LIST : null,
    }, 200, PRIVATE);
  }

  return badRequest('Permintaan tidak valid');
};
