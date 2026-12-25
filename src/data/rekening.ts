// Official bank accounts, shown on /legalitas. Not CMS-editable on purpose, like
// legal.ts: a wrong digit sends a donation to someone else. The same numbers are
// set in DonasiAja on donasi.yayasanalhidayah.com; change both together.
// Logos (149x70, white background) are the ones donors see there too.

export const REKENING_NAMA = 'YAYASAN AKSARA ALHIDAYAH INDONESIA';

export const REKENING: { bank: string; nomor: string; logo: string }[] = [
  { bank: 'Bank Mandiri', nomor: '1360000440559', logo: '/bank/mandiri.webp' },
  { bank: 'BRI', nomor: '100601000811563', logo: '/bank/bri.webp' },
  { bank: 'BSI', nomor: '7333738133', logo: '/bank/bsi.webp' },
  { bank: 'Bank Muamalat', nomor: '5010125793', logo: '/bank/muamalat.webp' },
  { bank: 'BCA', nomor: '7831472727', logo: '/bank/bca.webp' },
  { bank: 'BCA Syariah', nomor: '571111400', logo: '/bank/bca-syariah.webp' },
  { bank: 'BNI', nomor: '2014279131', logo: '/bank/bni.webp' },
];
