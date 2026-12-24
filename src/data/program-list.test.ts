import { expect, test } from 'bun:test';
import { Glob } from 'bun';
import { dedupeCampaigns, sapaanAnda, tidyTitle } from './program-list';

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

test('no informal address in the copy of public pages', async () => {
  const hits: string[] = [];
  for await (const f of new Glob('{pages,components,layouts,data,lib/seo}/**/*.{astro,ts,tsx}').scan('src')) {
    const path = f.replaceAll('\\', '/');
    if (/\.test\.ts$|\/admin\/|\/api\/|program-list\.ts$/.test(path)) continue;
    const lines = (await Bun.file(`src/${path}`).text()).split('\n');
    lines.forEach((line, i) => {
      // Campaign slugs (sumpahmu-menggantung…) are WordPress URLs, not copy.
      const copy = line.replace(/[\w-]*-[\w-]*-[\w-]*/g, '');
      if (/(?<!\p{L})(kak|kakak|banget)(?!\p{L})/iu.test(copy) || sapaanAnda(copy) !== copy) hits.push(`${path}:${i + 1} ${line.trim()}`);
    });
  }
  expect(hits).toEqual([]);
});
