import { expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { jumlahDana, laporanList, ringkasanTahunan } from './laporan';

test('the totals match the report documents', () => {
  const total = Object.fromEntries(laporanList.map((l) => [l.slug, jumlahDana(l.rekap)]));
  expect(total).toEqual({ 'oktober-2026': 6_517_926, 'september-2026': 11_117_500, 'april-2026': 0, 'februari-2026': 6_326_021 });
});

test('the yearly summary adds up every period and names the ones without fund figures', () => {
  const [y] = ringkasanTahunan();
  expect(y.tahun).toBe(2026);
  expect(y.program.map((p) => [p.program, p.jumlah, p.dana])).toEqual([
    ['Kafarat', 3199, 20_218_826],
    ["Wakaf Al-Qur'an", 70, 3_742_621],
  ]);
  expect(y.total).toBe(23_961_447);
  expect(y.belumAda).toEqual(['April 2026']);
});

test('newest first, unique addresses, photos exist', () => {
  const dates = laporanList.map((l) => l.pelaksanaan.tanggal);
  expect(dates).toEqual([...dates].sort().reverse());
  expect(new Set(laporanList.map((l) => l.slug)).size).toBe(laporanList.length);
  for (const l of laporanList) if (l.foto) expect(existsSync(join(import.meta.dir, '../../public', l.foto.src))).toBe(true);
});
