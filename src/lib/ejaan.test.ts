import { expect, test } from 'bun:test';
import { Glob } from 'bun';
import { ejaanBaku, ejaanBakuHtml, sapaanAnda } from './ejaan';

test('copy addresses the reader as Anda', () => {
  expect(sapaanAnda('Lunasi Hutang Puasamu, Bayar Fidyahmu!')).toBe('Lunasi Hutang Puasa Anda, Bayar Fidyah Anda!');
  expect(sapaanAnda('Tebus Sumpah yang Pernah Kamu Ucap')).toBe('Tebus Sumpah yang Pernah Anda Ucap');
  expect(sapaanAnda("Assalamu'alaikum, cahaya ilmu untuk tamu")).toBe("Assalamu'alaikum, cahaya ilmu untuk tamu");
});

test('standard spelling, and one form of jima\'', () => {
  expect(ejaanBaku('Hutang puasa Ramadhan, penggiat dakwah')).toBe('Utang puasa Ramadan, pegiat dakwah');
  expect(ejaanBaku('Wakaf Quran, mushaf Al-Quran, Al Qur’an')).toBe("Wakaf Al-Qur'an, mushaf Al-Qur'an, Al-Qur'an");
  expect(ejaanBaku("Kafarat Jima: tunaikan kafarat jima' dan Jima’ Anda")).toBe("Kafarat Jima': tunaikan kafarat jima' dan Jima' Anda");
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
    if (/\.test\.ts$|\/admin\/|\/api\/|program-induk\.ts$|lib\/ejaan\.ts$/.test(path)) continue;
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
