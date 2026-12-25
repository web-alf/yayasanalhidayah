import { describe, expect, test } from 'bun:test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { laporanList } from '../../data/laporan';
import { movedPath } from './moved';
import { withBuiltInPages, type PageSeo } from './page-seo';

describe('withBuiltInPages', () => {
  test('adds /kerja-sama when the admin has no row for it', () => {
    const page = withBuiltInPages([]).find((p) => p.path === '/kerja-sama');
    expect(page?.sitemap_include).toBe(true);
  });

  test('every public page is listed, except the social bio link list', () => {
    const files = readdirSync(join(import.meta.dir, '../../pages')).filter((f) => f.endsWith('.astro'));
    const routes = files.map((f) => (f === 'index.astro' ? '/' : `/${f.replace('.astro', '')}`));
    const expected = [...routes, '/artikel', '/laporan', ...laporanList.map((l) => `/laporan/${l.slug}`)].filter((p) => !['/404', '/link-bio-aksibaik'].includes(p));
    expect(withBuiltInPages([]).map((p) => p.path).sort()).toEqual(expected.sort());
  });

  test('an admin row wins, including taking the page out of the sitemap', () => {
    const row = { path: '/kerja-sama/', sitemap_include: false } as PageSeo;
    expect(withBuiltInPages([row]).filter((p) => p.path.startsWith('/kerja-sama'))).toEqual([row]);
  });
});

describe('moved pages', () => {
  test('old addresses point to the new page, with or without a trailing slash', () => {
    expect(movedPath('/privacy-police')).toBe('/kebijakan-privasi');
    expect(movedPath('/privacy-police/')).toBe('/kebijakan-privasi');
    expect(movedPath('/kebijakan-privasi')).toBeNull();
    expect(movedPath('/')).toBeNull();
  });

  test('a row under the old address is listed once, under the new one', () => {
    const row = { path: '/privacy-police', sitemap_include: true, sitemap_priority: 0.3 } as PageSeo;
    const hits = withBuiltInPages([row]).filter((p) => /priva/.test(p.path));
    expect(hits).toEqual([{ ...row, path: '/kebijakan-privasi' }]);
  });
});
