// Apply specific SQL migration files to the remote Supabase Postgres, then
// reload the PostgREST schema cache.
//
// Usage:
//   bun scripts/apply-migrations.mjs supabase/migrations/0028_x.sql [more.sql ...]
//
// Needs SUPABASE_DB_URL in .env.local (gitignored; Bun auto-loads it).
// Get it from Supabase Dashboard → Connect → "Session pooler" URI, with the
// database password filled in. Never commit it and never paste it in chat.
//
// Each file runs in its own transaction: if a statement fails, that file is
// rolled back and the script stops (later files are not run).

import postgres from 'postgres';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

const url = process.env.SUPABASE_DB_URL;
if (!url) {
  console.error('SUPABASE_DB_URL belum diset. Tambahkan ke .env.local (lihat komentar di atas script).');
  process.exit(1);
}
const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('Sebutkan file migration yang mau dijalankan.');
  process.exit(1);
}

const host = (() => { try { return new URL(url).host; } catch { return '(invalid URL)'; } })();
console.log(`Target: ${host}`);

const sql = postgres(url, { ssl: 'require', max: 1, onnotice: () => {} });
try {
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    await sql.begin((tx) => tx.unsafe(text));
    console.log(`OK  ${basename(file)}`);
  }
  await sql`notify pgrst, 'reload schema'`;
  console.log('OK  PostgREST schema cache reload');

  const cols = await sql`
    select column_name from information_schema.columns
    where table_schema = 'public' and table_name = 'programs'
      and column_name = 'show_on_home'
    order by column_name`;
  const featured = await sql`select count(*)::int as n from public.programs where show_on_home`;
  console.log(`Kolom programs: ${cols.map((c) => c.column_name).join(', ') || '(tidak ada)'}`);
  console.log(`Program tampil di beranda: ${featured[0].n}`);
} catch (e) {
  console.error(`GAGAL: ${e.message}`);
  process.exitCode = 1;
} finally {
  await sql.end();
}
