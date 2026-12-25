import { ejaanBaku } from '../lib/ejaan';
import { homePrograms } from './home-programs';

// Tidies the campaign list for /program. Only the page is affected: the DB rows
// and the WordPress campaign pages stay as they are.

const SMALL_WORDS = new Set([
  'agar', 'atas', 'bagi', 'dalam', 'dan', 'dari', 'dengan', 'di', 'hingga', 'ke',
  'kepada', 'oleh', 'pada', 'untuk', 'yang',
]);

/** Rewrites an ALL CAPS title in Title Case; any other title is returned as is. */
export function tidyTitle(title: string): string {
  if (/\p{Ll}/u.test(title) || !/\p{Lu}{2}/u.test(title)) return title;
  return title.toLowerCase().replace(/[\p{L}\d][\p{L}\d'’]*/gu, (w, i: number) =>
    i > 0 && SMALL_WORDS.has(w) ? w : w[0].toUpperCase() + w.slice(1));
}

// Words ending in -mu where it is not "your".
const NOT_YOUR = /^(ilmu|berilmu|temu|bertemu|ketemu|tamu|bertamu|jamu|semu|jemu|assalamu)$/i;

/** Campaign copy synced from WordPress mixes "kamu" and "Anda"; the site uses "Anda". */
export function sapaanAnda(text: string): string {
  return text
    .replace(/(?<!\p{L})(kamu|kalian)(?!\p{L})/giu, 'Anda')
    .replace(/(?<!\p{L})(\p{L}{2,})mu(?!\p{L})/giu, (w, noun) => (NOT_YOUR.test(w) ? w : `${noun} Anda`));
}

/** Everything a campaign title/description from WordPress needs before display. */
export const tidyCopy = (text: string) => ejaanBaku(sapaanAnda(tidyTitle(text)));

// WordPress copy that presses on guilt or fear, rewritten by hand: slug → neutral
// text. The campaign keeps its subject; its WordPress page still has the old title.
const NEUTRAL_COPY: Record<string, { title?: string; description?: string }> = {
  'tunaikan-kafarat-sebelum-terlambat': { title: 'Tunaikan Kafarat Anda' },
  'jangan-biarkan-kafarat-terus-menjadi-tanggungan': { title: 'Selesaikan Tanggungan Kafarat Anda' },
  'kewajiban-itu-tidak-hilang-meski-sudah-lama-berlalu': {
    description: 'Sumpah yang terucap lalu terlanggar memiliki ketentuan kafarat. Penunaiannya dapat Anda titipkan melalui kampanye ini.',
  },
  'sempurnakan-taubatmu-tunaikan-kafarat': {
    description: 'Untuk Anda yang melanggar sumpah atas nama Allah SWT atau melakukan jima\' pada siang hari di bulan Ramadan, kafaratnya dapat ditunaikan melalui kampanye ini.',
  },
  'sempurnakan-taubatmu-tunaikan-kafarat-segera': { title: 'Sempurnakan Taubat Anda, Tunaikan Kafarat' },
  'jangan-biarkan-kafarat-sumpahmu-menggantung-hingga-hari-kiamat': {
    title: 'Selesaikan Kafarat Sumpah Anda',
    description: 'Kafarat sumpah Anda dapat dititipkan melalui kampanye ini untuk disalurkan kepada yang berhak menerimanya.',
  },
  'jangan-biarkan-kafaratmu-menggantung-hingga-hari-kiamat': { title: 'Selesaikan Kafarat Anda' },
  'tuntaskan-hutang-puasa-dengan-fidyah': { title: 'Tuntaskan Utang Puasa dengan Fidyah' },
  'jangan-abaikan-kewajiban-kafarat-jima': { title: "Kafarat Jima': Kewajiban atas Pelanggaran Puasa Ramadan" },
  'jangan-menunda-kafarat-ikhtiarkan-penunaiannya': { title: 'Pahami Ketentuan Kafarat dan Ikhtiarkan Penunaiannya' },
  'jangan-biarkan-kafarat-menjadi-tanggungan': { title: "Selesaikan Tanggungan Kafarat Jima' Anda" },
  'tunaikan-kafarat-jima-anda': { title: "Selesaikan Tanggungan Kafarat Jima' Anda" },
  'tunaikan-kafarat-sumpah': { title: 'Masih Punya Tanggungan Sumpah? Tunaikan Kafaratnya' },
  'alhidayah-tunaikan-kafarat-sekarang': { title: 'Tunaikan Kewajiban Kafarat Anda' },
};

/** The title, image alt and description of a campaign as the site shows them. */
export function campaignCopy(p: { slug: string; title: string; alt: string; description: string }) {
  const neutral = NEUTRAL_COPY[p.slug];
  return {
    title: neutral?.title ?? tidyCopy(p.title),
    alt: neutral?.title ?? tidyCopy(p.alt),
    description: neutral?.description ?? tidyCopy(p.description),
  };
}

// Near-identical titles, checked by hand: hidden slug → the campaign shown instead.
// Both hidden campaigns no longer have a donation page (checked 24 Dec 2026).
const DUPLICATE_OF: Record<string, string> = {
  'sempurnakan-taubatmu-tunaikan-kafarat-segera': 'sempurnakan-taubatmu-tunaikan-kafarat',
  'jangan-biarkan-kafarat-sumpahmu-menggantung-hingga-hari-kiamat': 'jangan-biarkan-kafaratmu-menggantung-hingga-hari-kiamat',
};

const MAIN_SLUGS = new Set(homePrograms.map((p) => p.donasi_url.split('/').pop()));

/**
 * Leaves out synced campaigns nobody has donated to yet: mostly landing-page
 * variants for ads. They return by themselves after the first donation. The
 * homepage campaigns always stay, so every program keeps a card.
 */
export function withDonations<T extends { slug: string; raised_amount?: number | null; last_synced_at?: string | null }>(rows: T[]): T[] {
  return rows.filter((r) => !r.last_synced_at || (r.raised_amount ?? 0) > 0 || MAIN_SLUGS.has(r.slug));
}

const titleKey = (title: string) => title.toLowerCase().replace(/[^\p{L}\d]+/gu, ' ').trim();

/**
 * Keeps one card per title. The first one wins, so pass the list in display
 * order (getPrograms sorts by amount raised).
 */
export function dedupeCampaigns<T extends { slug: string; title: string }>(rows: T[]): T[] {
  const slugs = new Set(rows.map((r) => r.slug));
  const seen = new Set<string>();
  return rows.filter((r) => {
    const key = titleKey(r.title);
    if (slugs.has(DUPLICATE_OF[r.slug]) || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
