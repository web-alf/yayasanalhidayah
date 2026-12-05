// Dokumentasi kegiatan di halaman /tentang-kami.
//
// Struktur folder: public/kegiatan/<key>/<key>-<nomor>.webp  (nomor mulai dari 1,
// berurutan). Contoh: public/kegiatan/packing-sembako/packing-sembako-3.webp
//
// Menambah foto: taruh file dengan pola nama di atas, lalu naikkan `count`.
// Menambah kegiatan: buat folder baru, lalu tambah satu baris di `kegiatanList`.
//
// Catatan privasi: foto memuat wajah penerima manfaat (termasuk anak). Pastikan
// ada persetujuan dari yang bersangkutan/wali sebelum dipublikasikan.
export interface Kegiatan {
  key: string;
  label: string;
  /** Jumlah foto di folder kegiatan ini. */
  count: number;
}

export const kegiatanList: Kegiatan[] = [
  { key: 'santunan-yatim', label: 'Santunan Anak Yatim', count: 5 },
  { key: 'kunjungan-darul-falah', label: 'Kunjungan Ponpes Darul Falah', count: 5 },
  { key: 'distribusi-kafarat', label: 'Distribusi Kafarat', count: 5 },
  { key: 'packing-sembako', label: 'Packing Sembako', count: 10 },
  { key: 'wakaf-quran', label: 'Implementasi Wakaf Quran Alhidayah', count: 2 },
];

export const kegiatanImages = (k: Kegiatan) =>
  Array.from({ length: k.count }, (_, i) => ({
    src: `/kegiatan/${k.key}/${k.key}-${i + 1}.webp`,
    alt: `${k.label} - dokumentasi ${i + 1}`,
  }));
