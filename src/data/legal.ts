// Single source of truth for the yayasan's legal data. Every page (footer,
// Tentang Kami, Mengapa Kami, FAQ, legal pages, hero, SEO schema) reads from
// here — change it once, it changes everywhere. Not CMS-editable on purpose:
// legal numbers must stay identical across the site.

export const LEGAL = {
  sk: {
    label: 'SK Kemenkumham',
    number: 'AHU-0026851.AH.01.12.TAHUN 2026',
    date: '22 Juli 2026',
    year: 2026,
  },
  npwp: '0317.1430.1442.1000',
  nib: '1226000131617',
  bwi: '040/SPm/YAAI/IX/2026',
} as const;

/** "AHU-0026851.AH.01.12.TAHUN 2026 Tanggal 22 Juli 2026" */
export const SK_FULL = `${LEGAL.sk.number} Tanggal ${LEGAL.sk.date}`;

/** Ordered rows for lists/tables: [label, value]. */
export const LEGAL_ROWS: { label: string; value: string }[] = [
  { label: LEGAL.sk.label, value: SK_FULL },
  { label: 'NPWP', value: LEGAL.npwp },
  { label: 'NIB', value: LEGAL.nib },
  { label: 'BWI', value: LEGAL.bwi },
];
