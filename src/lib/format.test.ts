import { describe, expect, test } from 'bun:test';
import { formatTanggal } from './format';

describe('formatTanggal', () => {
  test('uses the WIB calendar day, not UTC', () => {
    expect(formatTanggal('2026-12-11T06:40:22+00:00')).toBe('11 Desember 2026');
    expect(formatTanggal('2026-12-11T18:00:00+00:00')).toBe('12 Desember 2026');
  });

  test('no usable date → null, so the figure is hidden', () => {
    for (const v of [null, undefined, '', 'bukan tanggal']) expect(formatTanggal(v)).toBeNull();
  });
});
