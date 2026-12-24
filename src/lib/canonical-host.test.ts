import { describe, expect, test } from 'bun:test';
import { canonicalRedirect } from './canonical-host';

describe('canonicalRedirect', () => {
  test.each([
    ['http://yayasanalhidayah.com/', 'https://yayasanalhidayah.com/'],
    ['https://www.yayasanalhidayah.com/', 'https://yayasanalhidayah.com/'],
    ['http://www.yayasanalhidayah.com/', 'https://yayasanalhidayah.com/'],
    ['http://www.yayasanalhidayah.com/artikel/a?utm_source=ig&x=1', 'https://yayasanalhidayah.com/artikel/a?utm_source=ig&x=1'],
    ['http://yayasanalhidayah.com//evil.com', 'https://yayasanalhidayah.com//evil.com'],
  ])('%s', (from, to) => expect(canonicalRedirect(from)).toBe(to));

  test.each([
    'https://yayasanalhidayah.com/',
    'http://localhost:4321/',
    'https://dev-yayasanalhidayah.salam-7f5.workers.dev/',
    'http://donasi.yayasanalhidayah.com/',
  ])('tidak redirect: %s', (url) => expect(canonicalRedirect(url)).toBeNull());
});
