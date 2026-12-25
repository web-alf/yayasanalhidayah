// Official bank accounts, shown on /legalitas. Not CMS-editable on purpose, like
// legal.ts: a wrong digit sends a donation to someone else. The same numbers are
// set in DonasiAja on donasi.yayasanalhidayah.com; change both together.

export const REKENING_NAMA = 'YAYASAN AKSARA ALHIDAYAH INDONESIA';

export const REKENING: { bank: string; nomor: string }[] = [
  { bank: 'Bank Mandiri', nomor: '1360000440559' },
  { bank: 'BRI', nomor: '100601000811563' },
  { bank: 'BSI', nomor: '7333738133' },
  { bank: 'Bank Muamalat', nomor: '5010125793' },
  { bank: 'BCA', nomor: '7831472727' },
  { bank: 'BCA Syariah', nomor: '571111400' },
  { bank: 'BNI', nomor: '2014279131' },
];
