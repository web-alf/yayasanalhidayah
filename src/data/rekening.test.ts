import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseImageSize } from '../lib/image-size';
import { REKENING, REKENING_NAMA } from './rekening';

test('every account has its own logo file', () => {
  expect(new Set(REKENING.map((r) => r.logo)).size).toBe(REKENING.length);
  for (const r of REKENING) {
    expect(parseImageSize(readFileSync(join(import.meta.dir, '../../public', r.logo)))).toEqual([149, 70]);
  }
});

// Written out a second time on purpose: a typo in rekening.ts must fail here.
test('official accounts are exactly the ones confirmed by the yayasan', () => {
  expect(REKENING_NAMA).toBe('YAYASAN AKSARA ALHIDAYAH INDONESIA');
  expect(REKENING.map((r) => `${r.bank} ${r.nomor}`)).toEqual([
    'Bank Mandiri 1360000440559',
    'BRI 100601000811563',
    'BSI 7333738133',
    'Bank Muamalat 5010125793',
    'BCA 7831472727',
    'BCA Syariah 571111400',
    'BNI 2014279131',
  ]);
});
