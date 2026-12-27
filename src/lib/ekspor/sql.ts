// Turns the exported rows into one SQL file for a NEW Supabase project that already
// has supabase/migrations applied.

import { TABEL_EKSPOR, type Akun, type Baris, type Bucket } from './tabel';

const ident = (name: string) => `"${name.replace(/"/g, '""')}"`;

/** Dollar-quoted literal whose tag does not occur in the text. */
export function kutip(text: string): string {
  let tag = '$ekspor$';
  for (let i = 1; text.includes(tag); i++) tag = `$ekspor${i}$`;
  return tag + text + tag;
}

function insertRows(name: string, rows: Baris[]): string {
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))].map(ident).join(', ');
  return `insert into public.${ident(name)} (${cols})
select ${cols} from jsonb_populate_recordset(null::public.${ident(name)}, ${kutip(JSON.stringify(rows))}::jsonb)
on conflict do nothing;`;
}

function insertAkun(akun: Akun[]): string {
  // Token columns must be '' and not null, see 0023_super_admin.sql. The API never
  // returns password hashes, so each account gets a random one until it is reset.
  return `create temp table ekspor_akun on commit drop as
select * from jsonb_to_recordset(${kutip(JSON.stringify(akun))}::jsonb)
  as x(id uuid, email text, email_confirmed_at timestamptz, created_at timestamptz, app_metadata jsonb, user_metadata jsonb);

-- The migrations create a super admin with its own id; the exported account replaces it.
delete from auth.identities where user_id in (
  select u.id from auth.users u join ekspor_akun a on a.email = u.email and a.id <> u.id);
delete from auth.users u using ekspor_akun a where a.email = u.email and a.id <> u.id;

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change_token_new, email_change,
  created_at, updated_at)
select '00000000-0000-0000-0000-000000000000', id, 'authenticated', 'authenticated', email,
  crypt(gen_random_uuid()::text, gen_salt('bf')), email_confirmed_at,
  coalesce(app_metadata, '{}'), coalesce(user_metadata, '{}'), '', '', '', '', created_at, now()
from ekspor_akun
on conflict do nothing;

insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
select id::text, id, jsonb_build_object('sub', id::text, 'email', email, 'email_verified', true), 'email', now(), now(), now()
from ekspor_akun
on conflict do nothing;`;
}

export function buatSql(data: Record<string, Baris[]>, akun: Akun[], buckets: Bucket[]): string {
  const names = TABEL_EKSPOR.map((t) => t.name);
  const parts = [
    `-- Data website Yayasan Al-Hidayah. Baca BACA-DULU.txt sebelum menjalankan berkas ini.
begin;

-- Berhenti bila database tujuan sudah dipakai: isi tabelnya akan diganti.
do $$ begin
  if exists (select 1 from public.articles) then
    raise exception 'Database ini sudah berisi artikel. Jalankan hanya di proyek Supabase yang baru.';
  end if;
end $$;

-- Triggers off: no audit rows, no automatic profiles, dates stay as exported.
set local session_replication_role = replica;`,
    `truncate ${names.map((n) => `public.${ident(n)}`).join(', ')};`,
  ];
  if (buckets.length) {
    parts.push(`insert into storage.buckets (id, name, public)
select id, id, public from jsonb_to_recordset(${kutip(JSON.stringify(buckets))}::jsonb) as x(id text, public boolean)
on conflict do nothing;`);
  }
  if (akun.length) parts.push(insertAkun(akun));
  for (const n of names) if (data[n]?.length) parts.push(insertRows(n, data[n]));
  parts.push('commit;');
  return parts.join('\n\n') + '\n';
}
