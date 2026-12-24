import { describe, expect, test } from 'bun:test';
import { withBuiltInPages, type PageSeo } from './page-seo';

describe('withBuiltInPages', () => {
  test('adds /kerja-sama when the admin has no row for it', () => {
    const page = withBuiltInPages([]).find((p) => p.path === '/kerja-sama');
    expect(page?.sitemap_include).toBe(true);
  });

  test('an admin row wins, including taking the page out of the sitemap', () => {
    const row = { path: '/kerja-sama/', sitemap_include: false } as PageSeo;
    expect(withBuiltInPages([row])).toEqual([row]);
  });
});
