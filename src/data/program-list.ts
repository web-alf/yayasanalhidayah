import { ejaanBaku } from '../lib/ejaan';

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

// Near-identical titles, checked by hand: hidden slug → the campaign shown instead.
// Both hidden campaigns no longer have a donation page (checked 24 Dec 2026).
const DUPLICATE_OF: Record<string, string> = {
  'sempurnakan-taubatmu-tunaikan-kafarat-segera': 'sempurnakan-taubatmu-tunaikan-kafarat',
  'jangan-biarkan-kafarat-sumpahmu-menggantung-hingga-hari-kiamat': 'jangan-biarkan-kafaratmu-menggantung-hingga-hari-kiamat',
};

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
