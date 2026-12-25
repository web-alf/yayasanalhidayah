import { expect, test } from 'bun:test';
import { articleSeoTitle, categoryDescription, termName } from './seo-copy';

test('the CMS title wins when it is usable', () => {
  expect(articleSeoTitle({ slug: 'panduan-ramadan-2027', title: 'x', meta_title: 'Panduan Baru dari Tentaklik' })).toBe('Panduan Baru dari Tentaklik');
});

test('a lowercase keyword or a long title is replaced, always within 70 characters', () => {
  expect(articleSeoTitle({ slug: 'a', title: 'Kafarat Sumpah Belum Dibayar', meta_title: 'kafarat sumpah' })).toBe('Kafarat Sumpah Belum Dibayar');
  expect(articleSeoTitle({ slug: 'panduan-ramadan-2027', title: 'x'.repeat(80), meta_title: null })).toStartWith('Panduan Ramadan 2027');
  expect(articleSeoTitle({ slug: 'baru', title: 'Judul panjang '.repeat(9), meta_title: null }).length).toBeLessThanOrEqual(70);
});

test('category names are capitalised', () => {
  expect(termName('ramadhan')).toBe('Ramadan');
  expect(termName('wakaf-quran')).toBe("Wakaf Al-Qur'an");
});

test('each category has its own description, within 160 characters', () => {
  const all = ['evergreen', 'kafarat', 'ramadhan', 'sedekah-anak-yatim', 'wakaf-quran', 'sedekah-subuh', 'zakat-fitrah'].map(categoryDescription);
  expect(new Set(all).size).toBe(all.length);
  for (const d of all) expect(d.length).toBeLessThanOrEqual(160);
});
