// Maps every donation campaign to exactly one parent program. Used by the
// /program filter and card label (so the two can never disagree) and by the WP
// sync. The first five match the homepage programs (home-programs.ts).

export const PROGRAM_INDUK = [
  'Kafarat',
  'Fidyah',
  "Wakaf Al-Qur'an",
  'Santunan Anak Yatim',
  'Sedekah Subuh',
  'Kemanusiaan',
] as const;

export type ProgramInduk = (typeof PROGRAM_INDUK)[number];

/** Values allowed by the check constraint on programs.category (migration 0020). */
export type DbCategory = 'Kafarat' | 'Fidyah' | 'Kemanusiaan';

export interface CampaignRef {
  slug: string;
  title: string;
  category?: string | null;
}

// Campaigns whose title and slug don't name their program (checked against the
// campaign pages on donasi.yayasanalhidayah.com).
const BY_SLUG: Record<string, ProgramInduk> = {
  'allah-tidak-menutup-ampunan': 'Kafarat',
  'kewajiban-itu-tidak-hilang-meski-sudah-lama-berlalu': 'Kafarat',
  'siapkan-hadiah-terbaik-untuk-orangtua': "Wakaf Al-Qur'an",
  'awali-pagi-dengan-sedekah': 'Sedekah Subuh',
};

// First match wins. Kafarat and fidyah come before yatim: "Fidyah untuk Yatim
// Dhuafa" is a fidyah campaign, the yatim are its recipients.
const RULES: [RegExp, ProgramInduk][] = [
  [/kafarat|kaffarah|sumpah/i, 'Kafarat'],
  [/fidya|h?utang[\s-]+puasa/i, 'Fidyah'],
  [/wakaf|mushaf|qur.?an/i, "Wakaf Al-Qur'an"],
  [/yatim/i, 'Santunan Anak Yatim'],
  [/subuh/i, 'Sedekah Subuh'],
];

/**
 * An explicit Kafarat/Fidyah choice in the admin wins. 'Kemanusiaan' is the
 * default the sync gives new campaigns, so it is not treated as a choice.
 */
export function programInduk({ slug, title, category }: CampaignRef): ProgramInduk {
  if (category === 'Kafarat' || category === 'Fidyah') return category;
  const text = `${title} ${slug}`;
  return BY_SLUG[slug] ?? RULES.find(([re]) => re.test(text))?.[1] ?? 'Kemanusiaan';
}

/** The parent program, narrowed to what the programs.category column accepts. */
export function dbCategory(c: CampaignRef): DbCategory {
  const induk = programInduk(c);
  return induk === 'Kafarat' || induk === 'Fidyah' ? induk : 'Kemanusiaan';
}
