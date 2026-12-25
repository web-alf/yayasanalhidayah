/** Pixel size read from the first bytes of a PNG, WebP or JPEG; null when unknown. */
export function parseImageSize(b: Uint8Array): [number, number] | null {
  if (b.length < 30) return null;
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const tag = (at: number) => String.fromCharCode(...b.subarray(at, at + 4));

  if (v.getUint32(0) === 0x89504e47) return [v.getUint32(16), v.getUint32(20)];

  if (tag(0) === 'RIFF' && tag(8) === 'WEBP') {
    if (tag(12) === 'VP8 ') return [v.getUint16(26, true) & 0x3fff, v.getUint16(28, true) & 0x3fff];
    if (tag(12) === 'VP8L') {
      const n = v.getUint32(21, true);
      return [(n & 0x3fff) + 1, ((n >>> 14) & 0x3fff) + 1];
    }
    if (tag(12) === 'VP8X') return [(v.getUint32(24, true) & 0xffffff) + 1, (v.getUint32(26, true) >>> 8) + 1];
    return null;
  }

  if (v.getUint16(0) === 0xffd8) {
    for (let i = 2; i + 9 < b.length && b[i] === 0xff; i += 2 + v.getUint16(i + 2)) {
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [v.getUint16(i + 7), v.getUint16(i + 5)];
    }
  }
  return null;
}
