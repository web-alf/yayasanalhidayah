import { expect, test } from 'bun:test';
import { Glob } from 'bun';
import { ejaanBaku, ejaanBakuHtml } from '../lib/ejaan';
import { campaignCopy, dedupeCampaigns, sapaanAnda, tidyCopy, tidyTitle, withDonations } from './program-list';

test('ALL CAPS titles become Title Case, others are untouched', () => {
  expect(tidyTitle("JANGAN BIARKAN KAFARAT JIMA' TERUS MENJADI TANGGUNGAN")).toBe("Jangan Biarkan Kafarat Jima' Terus Menjadi Tanggungan");
  expect(tidyTitle('WAKAF AL-QUR’AN UNTUK SANTRI DI PELOSOK')).toBe('Wakaf Al-Qur’an untuk Santri di Pelosok');
  for (const t of ['Fidyah Rp60.000: Tunaikan', 'Bantuan NTT', '1 Hari 3 Porsi', '2027']) expect(tidyTitle(t)).toBe(t);
});

test('one card per title: the first row wins, whatever its case or punctuation', () => {
  const rows = [
    { slug: 'a', title: "KAFARAT JIMA' ANDA" },
    { slug: 'b', title: 'Kafarat Jima’ Anda!' },
    { slug: 'c', title: 'Kafarat Sumpah Anda' },
  ];
  expect(dedupeCampaigns(rows).map((r) => r.slug)).toEqual(['a', 'c']);
});

test('a listed near-duplicate is hidden only while its replacement is listed', () => {
  const old = { slug: 'sempurnakan-taubatmu-tunaikan-kafarat-segera', title: 'Sempurnakan Taubatmu, Tunaikan Kafaratmu Segera' };
  const kept = { slug: 'sempurnakan-taubatmu-tunaikan-kafarat', title: 'Sempurnakan Taubatmu, Tunaikan Kafarat' };
  expect(dedupeCampaigns([old, kept])).toEqual([kept]);
  expect(dedupeCampaigns([old])).toEqual([old]);
});

test('campaign copy addresses the reader as Anda', () => {
  expect(sapaanAnda('Lunasi Hutang Puasamu, Bayar Fidyahmu!')).toBe('Lunasi Hutang Puasa Anda, Bayar Fidyah Anda!');
  expect(sapaanAnda('Tebus Sumpah yang Pernah Kamu Ucap')).toBe('Tebus Sumpah yang Pernah Anda Ucap');
  expect(sapaanAnda("Assalamu'alaikum, cahaya ilmu untuk tamu")).toBe("Assalamu'alaikum, cahaya ilmu untuk tamu");
});

test('standard spelling, and one form of jima\'', () => {
  expect(ejaanBaku('Hutang puasa Ramadhan, penggiat dakwah')).toBe('Utang puasa Ramadan, pegiat dakwah');
  expect(ejaanBaku('Wakaf Quran, mushaf Al-Quran, Al Qur’an')).toBe("Wakaf Al-Qur'an, mushaf Al-Qur'an, Al-Qur'an");
  expect(ejaanBaku("Kafarat Jima: tunaikan kafarat jima' dan Jima’ Anda")).toBe("Kafarat Jima': tunaikan kafarat jima' dan Jima' Anda");
  expect(tidyCopy("BAYAR KAFARATMU: JIMA DI BULAN RAMADHAN")).toBe("Bayar Kafarat Anda: Jima' di Bulan Ramadan");
});

test('article HTML: text gets standard spelling, links and images do not change', () => {
  expect(ejaanBakuHtml('<h2>Ramadhan</h2><p>Baca <a href="/artikel/persiapan-ramadhan">panduan Ramadhan</a> <img src="/a/ramadhan.png" alt="Ramadhan" title="dist quran.jpg" /> di situs.com/ramadhan, jima di</p>'))
    .toBe('<h2>Ramadan</h2><p>Baca <a href="/artikel/persiapan-ramadhan">panduan Ramadan</a> <img src="/a/ramadhan.png" alt="Ramadan" title="dist quran.jpg" /> di situs.com/ramadhan, jima\' di</p>');
  expect(ejaanBakuHtml('Al-Qur&#39;an dan jima&#39;')).toBe("Al-Qur'an dan jima'");
});

test('no informal address or non-standard spelling in the copy of public pages', async () => {
  const hits: string[] = [];
  for await (const f of new Glob('{pages,components,layouts,data,lib/seo}/**/*.{astro,ts,tsx}').scan('src')) {
    const path = f.replaceAll('\\', '/');
    if (/\.test\.ts$|\/admin\/|\/api\/|program-(list|induk)\.ts$/.test(path)) continue;
    const lines = (await Bun.file(`src/${path}`).text()).split('\n');
    lines.forEach((line, i) => {
      // Campaign slugs (sumpahmu-menggantung…) are WordPress URLs, not copy.
      const copy = line
        .replaceAll('\\', '')
        .replace(/[\w-]*-[\w-]*-[\w-]*/g, '')
        .replace(/\/[\w./-]+/g, '')
        .replace(/(['"])(jima|wakaf-quran)\1|^\s*jima:/g, ''); // ids and object keys
      if (/(?<!\p{L})(kak|kakak|banget)(?!\p{L})/iu.test(copy) || sapaanAnda(copy) !== copy || ejaanBaku(copy) !== copy) hits.push(`${path}:${i + 1} ${line.trim()}`);
    });
  }
  expect(hits).toEqual([]);
});

// Wording that presses on guilt or fear.
const PRESSURE = /menunda kehidupan|jangan (pulang|biarkan|sampai|tunda|tunggu|abaikan|hanya menyesali)|menggantung|kiamat|sebelum terlambat|menghantui|menggelayuti|(?<!\p{L})segera(?!\p{L})|!!/iu;

test('campaign copy that presses on guilt is replaced', () => {
  const show = (slug: string, title: string, description = '') => Object.values(campaignCopy({ slug, title, alt: title, description })).join(' ');
  expect(show('jangan-biarkan-kafaratmu-menggantung-hingga-hari-kiamat', 'Jangan Biarkan Kafaratmu Menggantung Hingga Hari Kiamat')).not.toMatch(PRESSURE);
  expect(show('sempurnakan-taubatmu-tunaikan-kafarat', 'Sempurnakan Taubatmu, Tunaikan Kafarat', 'Tunaikan Kafaratmu Segera...!!')).not.toMatch(PRESSURE);
  expect(show('lain', 'Bayar Fidyahmu!')).toContain('Bayar Fidyah Anda!');
});

test('no pressuring wording in the copy of public pages', async () => {
  const hits: string[] = [];
  for await (const f of new Glob('{pages,components,layouts,data,lib/seo}/**/*.{astro,ts,tsx}').scan('src')) {
    const path = f.replaceAll('\\', '/');
    if (/\.test\.ts$|\/admin\/|\/api\//.test(path)) continue;
    (await Bun.file(`src/${path}`).text()).split('\n').forEach((line, i) => {
      const copy = line.replace(/[\w-]*-[\w-]*-[\w-]*/g, '').replace(/!!(?=[\w(])/g, ''); // slugs, and !! in code
      if (PRESSURE.test(copy)) hits.push(`${path}:${i + 1} ${line.trim()}`);
    });
  }
  expect(hits).toEqual([]);
});

test('synced campaigns without donations are not listed, except the homepage campaigns', () => {
  const last_synced_at = '2026-12-11T06:40:26Z';
  const rows = [
    { slug: 'ada-donasi', raised_amount: 50_000, last_synced_at },
    { slug: 'varian-iklan', raised_amount: 0, last_synced_at },
    { slug: 'tunaikan-fidyah-bersama-alhidayah', raised_amount: 0, last_synced_at },
    { slug: 'dari-kode' }, // static fallback row, never synced
  ];
  expect(withDonations(rows).map((r) => r.slug)).toEqual(['ada-donasi', 'tunaikan-fidyah-bersama-alhidayah', 'dari-kode']);
});
