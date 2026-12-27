// Every table in the public schema, parents before children. tabel.test.ts compares
// this list with the migrations, so a new table cannot be left out of the export.
// `key` = primary key: gives the pages a stable order.

export const TABEL_EKSPOR: ReadonlyArray<{ name: string; key: readonly string[] }> = [
  { name: 'profiles', key: ['id'] },
  { name: 'settings', key: ['key'] },
  { name: 'seo_settings', key: ['key'] },
  { name: 'page_seo', key: ['path'] },
  { name: 'redirections', key: ['id'] },
  { name: 'redirection_404_log', key: ['id'] },
  { name: 'categories', key: ['id'] },
  { name: 'tags', key: ['id'] },
  { name: 'articles', key: ['id'] },
  { name: 'article_tags', key: ['article_id', 'tag_id'] },
  { name: 'media', key: ['id'] },
  { name: 'programs', key: ['id'] },
  { name: 'program_slides', key: ['id'] },
  { name: 'hero_slides', key: ['id'] },
  { name: 'why_us', key: ['id'] },
  { name: 'trust_logos', key: ['id'] },
  { name: 'testimonials', key: ['id'] },
  { name: 'stats', key: ['id'] },
  { name: 'features', key: ['id'] },
  { name: 'gallery', key: ['id'] },
  { name: 'faqs', key: ['id'] },
  { name: 'values_list', key: ['id'] },
  { name: 'team', key: ['id'] },
  { name: 'misi', key: ['id'] },
  { name: 'rekening', key: ['id'] },
  { name: 'penerima', key: ['id'] },
  { name: 'contact_submissions', key: ['id'] },
  { name: 'activity_log', key: ['id'] },
];

/** Login accounts live outside the public schema and are read through the Auth API. */
export const TABEL_AKUN = 'auth_users';

export const bolehEkspor = (role: string | null | undefined): boolean =>
  role === 'super_admin' || role === 'owner';

export interface Akun {
  id: string;
  email: string;
  email_confirmed_at: string | null;
  created_at: string;
  app_metadata: Record<string, unknown>;
  user_metadata: Record<string, unknown>;
}

export interface Bucket { id: string; public: boolean }
export type Baris = Record<string, unknown>;
