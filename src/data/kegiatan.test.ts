import { describe, expect, test } from 'bun:test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { kegiatanImages, kegiatanList } from './kegiatan';

const PUBLIC = join(import.meta.dir, '../../public');

describe('dokumentasi kegiatan', () => {
  for (const k of kegiatanList) {
    test(`${k.key}: setiap foto punya caption, setiap caption punya foto`, () => {
      const files = readdirSync(join(PUBLIC, 'kegiatan', k.key)).filter((f) => f.endsWith('.webp')).sort();
      expect(kegiatanImages(k).map((i) => i.src.split('/').pop()!).sort()).toEqual(files);
      expect(k.foto.every((c) => c.trim().length > 10)).toBe(true);
      expect(new Set(k.foto).size).toBe(k.foto.length);
    });
  }
});
