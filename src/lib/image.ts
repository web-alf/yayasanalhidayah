// Article images live in Supabase Storage at their uploaded size (up to 4 MB).
// Its image endpoint resizes them, so pages can offer a srcset.
import { parseImageSize } from './image-size';

const OBJECT = '/storage/v1/object/public/';
const RENDER = '/storage/v1/render/image/public/';
const resizable = (url: string) => /^https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/[^?"\s]+\.(png|jpe?g|webp)$/i.test(url);

const resized = (url: string, width: number, height?: number) =>
  `${url.replace(OBJECT, RENDER)}?width=${width}${height ? `&height=${height}&resize=cover` : ''}`;

export interface ImageAttrs { src: string; width?: number; height?: number; srcset?: string }

/** Card image cropped to ratio w:h, the way its box already crops it. */
export function cardImage(url: string, w: number, h: number): ImageAttrs {
  const at = (width: number) => resized(url, width, Math.round((width * h) / w));
  if (!resizable(url)) return { src: url, width: w, height: h };
  return { src: at(720), width: w, height: h, srcset: [400, 720, 1120].map((n) => `${at(n)} ${n}w`).join(', ') };
}

// Uploaded files never change under the same name, so one read per isolate is enough.
const sizes = new Map<string, Promise<[number, number] | null>>();

function imageSize(url: string): Promise<[number, number] | null> {
  let size = sizes.get(url);
  if (!size) {
    size = fetch(url, { headers: { Range: 'bytes=0-65535' }, signal: AbortSignal.timeout(2000), cf: { cacheEverything: true, cacheTtl: 2592000 } } as RequestInit)
      .then(async (r) => (r.ok ? parseImageSize(new Uint8Array(await r.arrayBuffer())) : null))
      .catch(() => null)
      .then((s) => { if (!s) sizes.delete(url); return s; });
    sizes.set(url, size);
  }
  return size;
}

/** Uncropped image: its real size, plus smaller versions. */
export async function fullImage(url: string): Promise<ImageAttrs> {
  const size = resizable(url) ? await imageSize(url) : null;
  if (!size) return { src: url };
  const [width, height] = size;
  const widths = [400, 720, 1120, 1320, 1440].filter((n) => n < width);
  if (!widths.length) return { src: url, width, height };
  return {
    src: resized(url, widths.filter((n) => n <= 1120).at(-1)!),
    width,
    height,
    srcset: widths.map((n) => `${resized(url, n)} ${n}w`).join(', '),
  };
}

/** Adds width, height and srcset to the images in an article body. */
export async function articleImages(html: string): Promise<string> {
  const urls = [...new Set([...html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/gi)].map((m) => m[1]))];
  const images = new Map(await Promise.all(urls.map(async (u) => [u, await fullImage(u)] as const)));
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    const img = images.get(tag.match(/\ssrc="([^"]+)"/i)?.[1] ?? '');
    if (!img?.width || !img.height) return tag;
    // A width set in the editor is the display width; keep it.
    const width = Number(tag.match(/\swidth="(\d+)(?:px)?"/i)?.[1]) || img.width;
    const height = Math.round((width * img.height) / img.width);
    const srcset = img.srcset ? ` srcset="${img.srcset.replace(/&/g, '&amp;')}" sizes="(min-width: 800px) ${Math.min(width, 660)}px, calc(100vw - 40px)"` : '';
    return tag
      .replace(/\s(?:width|height|srcset|sizes|decoding)="[^"]*"/gi, '')
      .replace(/\ssrc="[^"]+"/i, ` src="${img.src.replace(/&/g, '&amp;')}"${srcset} width="${width}" height="${height}" decoding="async"`);
  });
}
