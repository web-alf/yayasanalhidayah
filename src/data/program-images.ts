// Real sizes of the campaign images on donasi.yayasanalhidayah.com. WordPress keeps
// a 768px copy of each wide one. A new campaign works without an entry here: it
// is assumed to be a 2:1 banner and shown at its original size.
import type { ImageAttrs } from '@/lib/image';

const UPLOADS = 'https://donasi.yayasanalhidayah.com/wp-content/uploads/';
const SIZES: Record<string, [number, number]> = {
  '2026/07/1-14-1.png': [1000, 449],
  '2026/07/2-11-dymasyogaf.webp': [1000, 449],
  '2026/07/3-11-1-dymasyogaf.webp': [1000, 449],
  '2026/07/HERO-KAFARAT-AKSIBAIK.png': [1280, 640],
  '2026/07/alhidayah-wakaf-quran_20251225_141807_0000.webp': [600, 300],
  '2026/08/HERO-SS-ALHIDAYAH.webp': [1000, 449],
  '2026/10/1-4-1-dymasyogaf.webp': [1625, 730],
  '2026/10/HERO-ALHIDAH-DAY-dymasyogaf.jpg': [1280, 640],
  '2026/11/Hero-3.png': [1280, 640],
  '2026/11/Meta-Kafarat-dymasyogaf.jpg': [1000, 449],
  '2026/12/Hero-7.png': [1280, 640],
};

export function programImage(src: string): ImageAttrs {
  if (src.startsWith('/program/')) return { src, width: 800, height: 600 };
  const size = SIZES[src.replace(UPLOADS, '')];
  if (!size) return { src, width: 1280, height: 640 };
  const [width, height] = size;
  if (width <= 768) return { src, width, height };
  const small = src.replace(/(\.\w+)$/, `-768x${Math.round((768 * height) / width)}$1`);
  return { src, width, height, srcset: `${small} 768w, ${src} ${width}w` };
}
