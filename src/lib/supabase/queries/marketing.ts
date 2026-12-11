// Shared, typed marketing-content queries used by the build-time static pages.
// One place owns the column selection + ordering so every page is consistent.

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database, HeroSlide, Stat, Feature, ProgramSlide, GalleryItem, Testimonial, Faq, Penerima, ValueItem, TeamMember, Misi, Rekening } from '../types';

type DB = SupabaseClient<Database>;
type MaybeDB = DB | null;

// When supabaseStatic is null (no env configured), every query returns [].
// This lets `bun run build` succeed before Supabase is set up.

export async function getHeroSlides(client: MaybeDB): Promise<HeroSlide[]> {
  if (!client) return [];
  const { data } = await client.from('hero_slides').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as HeroSlide[];
}
export async function getStats(client: MaybeDB, grp: 'home' | 'penerima'): Promise<Stat[]> {
  if (!client) return [];
  const { data } = await client.from('stats').select('*').eq('is_published', true).eq('grp', grp).order('sort_order');
  return (data ?? []) as Stat[];
}
export async function getFeatures(client: MaybeDB): Promise<Feature[]> {
  if (!client) return [];
  const { data } = await client.from('features').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as Feature[];
}
export async function getProgramSlides(client: MaybeDB): Promise<ProgramSlide[]> {
  if (!client) return [];
  const { data } = await client.from('program_slides').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as ProgramSlide[];
}
export async function getGallery(client: MaybeDB): Promise<GalleryItem[]> {
  if (!client) return [];
  const { data } = await client.from('gallery').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as GalleryItem[];
}
export async function getTestimonials(client: MaybeDB): Promise<Testimonial[]> {
  if (!client) return [];
  const { data } = await client.from('testimonials').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as Testimonial[];
}
export async function getFaqs(client: MaybeDB): Promise<Faq[]> {
  if (!client) return [];
  const { data } = await client.from('faqs').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as Faq[];
}
export async function getPenerima(client: MaybeDB): Promise<Penerima[]> {
  if (!client) return [];
  const { data } = await client.from('penerima').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as Penerima[];
}
export async function getValues(client: MaybeDB): Promise<ValueItem[]> {
  if (!client) return [];
  const { data } = await client.from('values_list').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as ValueItem[];
}
export async function getTeam(client: MaybeDB): Promise<TeamMember[]> {
  if (!client) return [];
  const { data } = await client.from('team').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as TeamMember[];
}
export async function getMisi(client: MaybeDB): Promise<Misi[]> {
  if (!client) return [];
  const { data } = await client.from('misi').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as Misi[];
}
export async function getRekening(client: MaybeDB): Promise<Rekening[]> {
  if (!client) return [];
  const { data } = await client.from('rekening').select('*').eq('is_published', true).order('sort_order');
  return (data ?? []) as Rekening[];
}

// ── programs (yayasanalhidayah donation campaigns) ───────────────────────────
export type Program = Database['public']['Tables']['programs']['Row'];

/**
 * All published programs for the /program page, highest-traction first:
 * funds raised desc, then donor count, then the admin-authored sort_order as a
 * tiebreaker for not-yet-funded rows. So the campaign that has collected the
 * most rupiah always leads the grid.
 */
export async function getPrograms(client: MaybeDB): Promise<Program[]> {
  if (!client) return [];
  const { data } = await client
    .from('programs')
    .select('*')
    .eq('is_published', true)
    .order('raised_amount', { ascending: false, nullsFirst: false })
    .order('donatur_count', { ascending: false, nullsFirst: false })
    .order('sort_order', { ascending: true });
  return (data ?? []) as Program[];
}

/** How many programs the homepage "Program" section shows. */
export const HOME_PROGRAMS_LIMIT = 5;

/**
 * Programs for the homepage "Program" section.
 * 1. Admin picks first: published rows with show_on_home = true, in the admin
 *    list order (sort_order), capped at `n`.
 * 2. If fewer than `n` are picked, fill the rest with the highest-traction
 *    programs (funds raised, then donors, then newest) not already shown.
 */
export async function getHomePrograms(client: MaybeDB, n = HOME_PROGRAMS_LIMIT): Promise<Program[]> {
  if (!client) return [];
  const { data: picked } = await client
    .from('programs')
    .select('*')
    .eq('is_published', true)
    .eq('show_on_home', true)
    .order('sort_order', { ascending: true })
    .limit(n);
  const featured = (picked ?? []) as Program[];
  if (featured.length >= n) return featured;

  const { data: top } = await client
    .from('programs')
    .select('*')
    .eq('is_published', true)
    .order('raised_amount', { ascending: false, nullsFirst: false })
    .order('donatur_count', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false })
    .limit(n + featured.length);
  const taken = new Set(featured.map((p) => p.id));
  const fill = ((top ?? []) as Program[]).filter((p) => !taken.has(p.id));
  return [...featured, ...fill].slice(0, n);
}

export type TrustLogo = Database['public']['Tables']['trust_logos']['Row'];
export async function getTrustLogos(client: MaybeDB): Promise<TrustLogo[]> {
  if (!client) return [];
  const { data } = await client.from('trust_logos').select('*').eq('is_published', true).order('sort_order', { ascending: true });
  return (data ?? []) as TrustLogo[];
}

export type WhyUsItem = Database['public']['Tables']['why_us']['Row'];
export async function getWhyUs(client: MaybeDB): Promise<WhyUsItem[]> {
  if (!client) return [];
  const { data } = await client.from('why_us').select('*').eq('is_published', true).order('sort_order', { ascending: true });
  return (data ?? []) as WhyUsItem[];
}

export type SettingsMap = Record<string, Record<string, unknown>>;
export async function getSettings(client: MaybeDB): Promise<SettingsMap> {
  if (!client) return {};
  const { data } = await client.from('settings').select('key, value');
  const rows = (data ?? []) as Array<{ key: string; value: Record<string, unknown> | null }>;
  const map: SettingsMap = {};
  for (const row of rows) map[row.key] = row.value ?? {};
  return map;
}
