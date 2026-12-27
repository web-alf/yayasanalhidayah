// Browser side of the export: reads /api/export page by page and builds one ZIP.
// Built here instead of in the Worker, which has tight CPU, memory and subrequest limits.

import { strToU8, Zip, ZipDeflate, ZipPassThrough } from 'fflate';
import { buatSql } from './sql';
import { TABEL_AKUN, type Akun, type Baris, type Bucket } from './tabel';

type Fetch = (url: string, init?: RequestInit) => Promise<Response>;

export interface HasilEkspor {
  blob: Blob;
  baris: number;
  berkas: number;
  /** Files listed in Storage that could not be downloaded. */
  gagal: string[];
}

const API = '/api/export';

async function coba(fetcher: Fetch, url: string, init?: RequestInit): Promise<Response> {
  let pesan = 'Gagal mengambil data';
  for (let i = 0; i < 3; i++) {
    if (i) await new Promise((r) => setTimeout(r, 500 * i));
    try {
      const res = await fetcher(url, init);
      if (res.ok) return res;
      pesan = ((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? pesan;
      if (res.status < 500 && res.status !== 429) break;
    } catch { pesan = 'Koneksi terputus'; }
  }
  throw new Error(pesan);
}

async function ambilTabel(fetcher: Fetch, name: string): Promise<Baris[]> {
  const rows: Baris[] = [];
  for (;;) {
    const res = await coba(fetcher, `${API}?table=${name}&from=${rows.length}`);
    const page = (await res.json()) as { rows: Baris[]; total: number };
    rows.push(...page.rows);
    if (rows.length >= page.total) return rows;
    if (!page.rows.length) throw new Error(`Data tabel ${name} tidak lengkap, coba lagi`);
  }
}

async function daftarBerkas(fetcher: Fetch, bucket: string): Promise<string[]> {
  const files: string[] = [];
  const folders = [''];
  for (let dir = folders.shift(); dir !== undefined; dir = folders.shift()) {
    for (let from: number | null = 0; from !== null;) {
      const res = await coba(fetcher, `${API}?${new URLSearchParams({ bucket, prefix: dir, from: String(from) })}`);
      const page = (await res.json()) as { files: string[]; folders: string[]; next: number | null };
      files.push(...page.files);
      folders.push(...page.folders);
      from = page.next;
    }
  }
  return files;
}

export async function buatEkspor(fetcher: Fetch, lapor: (pesan: string) => void): Promise<HasilEkspor> {
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let zipError: Error | null = null;
  const zip = new Zip((err, chunk) => {
    if (err) zipError = err;
    else chunks.push(chunk as Uint8Array<ArrayBuffer>);
  });
  const teks = (name: string, isi: string) => {
    const f = new ZipDeflate(name, { level: 6 });
    zip.add(f);
    f.push(strToU8(isi), true);
  };
  const json = (name: string, isi: unknown) => teks(name, JSON.stringify(isi, null, 2));

  lapor('Menyiapkan…');
  const mulai = await coba(fetcher, API, { method: 'POST' });
  const { tables, buckets, source } = (await mulai.json()) as { tables: string[]; buckets: Bucket[]; source: string };

  const data: Record<string, Baris[]> = {};
  for (const [i, name] of tables.entries()) {
    lapor(`Tabel ${i + 1} dari ${tables.length}: ${name}`);
    data[name] = await ambilTabel(fetcher, name);
    json(`data/${name}.json`, data[name]);
  }
  const akun = (await ambilTabel(fetcher, TABEL_AKUN)) as unknown as Akun[];
  json('data/akun-login.json', akun);
  teks('data.sql', buatSql(data, akun, buckets));

  lapor('Membaca daftar berkas…');
  const antre: { bucket: string; path: string }[] = [];
  for (const b of buckets) {
    for (const path of await daftarBerkas(fetcher, b.id)) antre.push({ bucket: b.id, path });
  }
  const total = antre.length;
  const gagal: string[] = [];
  let berkas = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let f = antre.shift(); f; f = antre.shift()) {
      const name = `${f.bucket}/${f.path}`;
      try {
        const res = await coba(fetcher, `${API}?${new URLSearchParams(f)}`);
        const isi = new Uint8Array(await res.arrayBuffer());
        // Images are already compressed: store them as they are.
        const entry = new ZipPassThrough(`storage/${name}`);
        zip.add(entry);
        entry.push(isi, true);
        berkas++;
      } catch { gagal.push(name); }
      lapor(`Berkas ${berkas + gagal.length} dari ${total}`);
    }
  }));

  const baris = Object.values(data).reduce((n, r) => n + r.length, 0);
  json('ringkasan.json', {
    dibuat: new Date().toISOString(),
    sumber: source,
    baris: Object.fromEntries(Object.entries(data).map(([k, r]) => [k, r.length])),
    akun: akun.length,
    berkas,
    berkas_gagal: gagal,
  });
  teks('BACA-DULU.txt', panduan(source));
  zip.end();
  if (zipError) throw zipError;
  return { blob: new Blob(chunks, { type: 'application/zip' }), baris, berkas, gagal };
}

function panduan(source: string): string {
  return `EKSPOR DATA WEBSITE YAYASAN AL-HIDAYAH

RAHASIA. Berisi data pribadi (pesan masuk, penerima, akun admin, log aktivitas).
Jangan dikirim ke grup atau disimpan di folder bersama. Hapus setelah selesai dipakai.

ISI
  data.sql         semua tabel dan akun, siap dijalankan di proyek Supabase baru
  data/            isi tiap tabel dalam bentuk JSON
  storage/         gambar dan dokumen, satu folder per bucket
  ringkasan.json   jumlah baris dan berkas, untuk pencocokan

CARA MEMINDAHKAN
  1. Buat proyek Supabase baru, lalu jalankan migrasi dari repo website:
       bunx supabase link --project-ref <ref-baru>
       bunx supabase db push
  2. Di data.sql, ganti semua alamat lama dengan alamat proyek baru:
       ${source}
  3. Jalankan data.sql di SQL Editor Supabase, atau dengan psql bila berkasnya terlalu besar.
     Berkas ini menolak berjalan di database yang sudah berisi artikel.
  4. Di Supabase > Storage, unggah isi storage/<bucket>/ ke bucket bernama sama.
     Susunan folder dan nama berkas jangan diubah.
  5. Password tidak ikut terbawa. Atur password baru untuk tiap akun di SQL Editor:
       update auth.users set encrypted_password = crypt('PASSWORD-BARU', gen_salt('bf'))
       where email = 'email@akun';
  6. Ganti alamat dan kunci Supabase di wrangler.jsonc, .env.production, dan secret Worker.
  7. Cocokkan jumlahnya dengan ringkasan.json.

TIDAK TERMASUK
  Data donasi dan donatur. Itu ada di WordPress (donasi.yayasanalhidayah.com), bukan di sini.
`;
}
