// Per-path SEO overrides (`page_seo`). Lets the admin control title, meta,
// robots, canonical and social tags for any non-article route without touching
// the .astro file.

import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../supabase/types';
import type { RobotsToken } from './settings';
import { laporanList } from '../../data/laporan';
import { movedPath } from './moved';

export interface PageSeo {
  path: string;
  label: string;
  title: string | null;
  description: string | null;
  canonical: string | null;
  robots: RobotsToken[] | null;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  twitter_title: string | null;
  twitter_description: string | null;
  twitter_image: string | null;
  schema_type: string;
  sitemap_include: boolean;
  sitemap_priority: number;
  sitemap_changefreq: string;
  updated_at?: string;
}

/**
 * Code-owned routes that must be in the sitemap before anyone adds a `page_seo`
 * row for them. A row with the same path always wins, so the admin can still
 * change the priority or take the page out. A test checks that every public page
 * is here; /link-bio-aksibaik is left out on purpose (a link list for social bios).
 */
const BUILT_IN_PAGES: Pick<PageSeo, 'path' | 'label'>[] = [
  { path: '/', label: 'Beranda' },
  { path: '/program', label: 'Program Donasi' },
  { path: '/artikel', label: 'Artikel' },
  { path: '/tentang-kami', label: 'Tentang Kami' },
  { path: '/kontak', label: 'Kontak' },
  { path: '/legalitas', label: 'Legalitas & Rekening Resmi' },
  { path: '/laporan', label: 'Laporan Penyaluran' },
  ...laporanList.map((l) => ({ path: `/laporan/${l.slug}`, label: `Laporan ${l.periode}` })),
  { path: '/faq', label: 'FAQ' },
  { path: '/kerja-sama', label: 'Kerja Sama' },
  { path: '/kebijakan-privasi', label: 'Kebijakan Privasi' },
  { path: '/syarat-dan-ketentuan', label: 'Syarat dan Ketentuan' },
  { path: '/kalkulator-kafarat', label: 'Kalkulator Kafarat' },
  { path: '/doaanakyatim-alhidayah', label: 'Titip Doa Anak Yatim' },
];

export function withBuiltInPages(input: PageSeo[]): PageSeo[] {
  // A row saved under an old address describes the page at its new one.
  const paths = new Set(input.map((r) => r.path));
  const rows = input
    .filter((r) => !paths.has(movedPath(r.path) ?? ''))
    .map((r) => ({ ...r, path: movedPath(r.path) ?? r.path }));
  const known = new Set(rows.map((r) => normalizePath(r.path)));
  return [
    ...rows,
    ...BUILT_IN_PAGES.filter((p) => !known.has(p.path)).map((p) => ({
      ...p,
      title: null, description: null, canonical: null, robots: null,
      og_title: null, og_description: null, og_image: null,
      twitter_title: null, twitter_description: null, twitter_image: null,
      schema_type: 'WebPage', sitemap_include: true, sitemap_priority: 0.5, sitemap_changefreq: 'weekly',
    })),
  ];
}

// Same short TTL as the settings cache — one DB round trip per isolate/minute
// instead of one per request.
const CACHE_TTL_MS = 60_000;
let cache: { at: number; rows: Map<string, PageSeo> } | null = null;

export function invalidatePageSeoCache(): void {
  cache = null;
}

/** Strip the trailing slash so "/program/" and "/program" share one row. */
export function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  const p = pathname.split('?')[0].split('#')[0];
  return p !== '/' && p.endsWith('/') ? p.slice(0, -1) : p;
}

async function loadAll(client: SupabaseClient<Database>): Promise<Map<string, PageSeo>> {
  const db = client as any; // generated types update after migration push
  const now = Date.now();
  if (cache && now - cache.at < CACHE_TTL_MS) return cache.rows;
  const { data } = await db.from('page_seo').select('*');
  const rows = new Map<string, PageSeo>();
  for (const row of (data ?? []) as unknown as PageSeo[]) {
    const path = normalizePath(row.path);
    const moved = movedPath(path);
    if (!moved) rows.set(path, row);
    else if (!rows.has(moved)) rows.set(moved, row);
  }
  cache = { at: now, rows };
  return rows;
}

export async function getPageSeo(
  client: SupabaseClient<Database> | null,
  pathname: string,
): Promise<PageSeo | null> {
  if (!client) return null;
  try {
    return (await loadAll(client)).get(normalizePath(pathname)) ?? null;
  } catch {
    // SEO overrides are decoration — never break a page render over them.
    return null;
  }
}

export async function listPageSeo(
  client: SupabaseClient<Database> | null,
): Promise<PageSeo[]> {
  if (!client) return [];
  const { data, error } = await (client as any).from('page_seo').select('*').order('path');
  if (error) throw new Error('Failed to load page SEO');
  return (data ?? []) as unknown as PageSeo[];
}
