import { afterEach, expect, spyOn, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { kegiatanImages, kegiatanList } from '../data/kegiatan';
import { homePrograms } from '../data/home-programs';
import { articleImages, cardImage } from './image';
import { parseImageSize } from './image-size';

const PUBLIC = join(import.meta.dir, '../../public');
const local = (src: string) => parseImageSize(readFileSync(join(PUBLIC, src)));
const URL_ = 'https://abc.supabase.co/storage/v1/object/public/media/2026/a.png';
const png = (w: number, h: number) => {
  const b = new Uint8Array(40);
  const v = new DataView(b.buffer);
  v.setUint32(0, 0x89504e47); v.setUint32(16, w); v.setUint32(20, h);
  return b;
};
const mock = () => spyOn(globalThis, 'fetch').mockImplementation((async () => new Response(png(1448, 1086))) as any);
afterEach(() => { (globalThis.fetch as any).mockRestore?.(); });

test('size is read from real PNG and WebP files', () => {
  expect(local('logo/logo-aksara-alhidayah.png')).toEqual([681, 164]);
  expect(local('program/program-fidyah.webp')).toEqual([800, 600]);
  expect(parseImageSize(new Uint8Array(40))).toBeNull();
});

test('activity photos declare the ratio of their own file', () => {
  for (const img of kegiatanList.flatMap(kegiatanImages)) expect([img.src, img.width, img.height]).toEqual([img.src, ...local(img.src)!]);
});

test('homepage banners declare their own size and have the small copy', () => {
  for (const p of homePrograms) {
    if (!p.image || !p.imageWidth) continue; // shown as a text panel
    expect([p.image, ...local(p.image)!]).toEqual([p.image, p.imageWidth, p.imageWidth / 2]);
    if (p.imageWidth > 720) expect(local(p.image.replace('.webp', '-720.webp'))).toEqual([720, 360]);
  }
});

test('card images are cropped to the card ratio; other hosts stay as they are', () => {
  const img = cardImage(URL_, 1280, 720);
  expect(img.srcset).toContain('/render/image/public/media/2026/a.png?width=400&height=225&resize=cover 400w');
  expect(cardImage('https://example.com/a.png', 1280, 720)).toEqual({ src: 'https://example.com/a.png', width: 1280, height: 720 });
});

test('article images get the real ratio and keep the width chosen in the editor', async () => {
  mock();
  const out = await articleImages(`<p>x</p><img src="${URL_}" alt="a" width="1000" loading="lazy" /><img src="https://example.com/b.png">`);
  expect(out).toContain('width="1000" height="750"');
  expect(out).toContain('?width=1440 1440w"');
  expect(out).toContain('alt="a"');
  expect(out).toContain('<img src="https://example.com/b.png">');
});
