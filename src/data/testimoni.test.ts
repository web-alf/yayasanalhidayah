import { expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { chatImages, namaDonatur, tanpaJenisPelanggaran, testimoniBeranda, testimoniKafarat } from './testimoni';

const semua = [...testimoniBeranda, ...testimoniKafarat];

test('donors are shown as "Hamba Allah, Kota · Donatur <program>"', () => {
  expect(namaDonatur({ kota: 'Bandung', program: 'Kafarat' })).toBe('Hamba Allah, Bandung · Donatur Kafarat');
  expect(namaDonatur({ program: 'Fidyah' })).toBe('Hamba Allah · Donatur Fidyah');
  expect(namaDonatur({})).toBe('Hamba Allah');
  for (const nama of [...semua.map(namaDonatur), ...chatImages.map((c) => c.nama)]) expect(nama).toMatch(/^Hamba Allah(, [^·]+)?( · Donatur .+)?$/);
});

test('no testimonial names a person or the kind of violation', () => {
  for (const t of semua) expect(JSON.stringify(t)).not.toMatch(/jima|sumpah|zihar|\bila\b|bunda|bapak/i);
  expect(tanpaJenisPelanggaran("menunaikan <em>kafarat jima'</em>, kafarat sumpah palsu ini, Kafarat Sumpah.")).toBe('menunaikan <em>kafarat</em>, kafarat ini, Kafarat.');
  expect(tanpaJenisPelanggaran('program kafarat ini')).toBe('program kafarat ini');
});

test('every chat screenshot exists', () => {
  for (const c of chatImages) expect(existsSync(`public${c.src}`)).toBe(true);
});
