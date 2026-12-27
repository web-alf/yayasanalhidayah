// Dokumentasi kegiatan di beranda dan /tentang-kami.
//
// Struktur folder: public/kegiatan/<key>/<key>-<nomor>.webp  (nomor mulai dari 1,
// berurutan). Contoh: public/kegiatan/packing-sembako/packing-sembako-3.webp
//
// Menambah foto: taruh file dengan pola nama di atas, lalu tambah satu caption di
// `foto` dengan urutan yang sama. Menambah kegiatan: buat folder baru, lalu tambah
// satu entri di `kegiatanList`.
//
// Caption hanya menulis yang terlihat di foto. `tanggal` diisi hanya kalau ada
// buktinya (artikel, laporan); kalau belum pasti, kosongkan, jangan ditebak.
//
// Catatan privasi: foto memuat wajah penerima manfaat (termasuk anak). Pastikan
// ada persetujuan dari yang bersangkutan/wali sebelum dipublikasikan.
export type Tahap = 'Persiapan paket' | 'Penyaluran' | 'Kunjungan';

/** Pixel size of the photo files (checked by lib/image.test.ts). */
export const FOTO = [1080, 608] as const;
export const FOTO_WAKAF = [1200, 555] as const;

export interface Kegiatan {
  key: string;
  label: string;
  tahap: Tahap;
  /** Nama kegiatan yang tampil di caption tiap foto. */
  acara: string;
  tanggal?: string;
  /** Satu caption per foto, urut sesuai nomor file. */
  foto: string[];
  /** Ukuran file kalau bukan FOTO. */
  ukuran?: readonly [number, number];
}

export const kegiatanList: Kegiatan[] = [
  {
    key: 'santunan-yatim',
    label: 'Santunan Anak Yatim',
    tahap: 'Penyaluran',
    acara: 'Santunan anak yatim, Haul Akbar Masyayikh Ponpes Darul Falah',
    tanggal: '11 Oktober 2026',
    foto: [
      'Anak-anak penerima santunan bersama pendamping di atas panggung.',
      'Pendamping menyapa anak-anak penerima santunan.',
      'Foto bersama penerima santunan dengan bingkisan yayasan.',
      'Penerima santunan dengan bingkisan di depan mereka.',
      'Kelompok penerima santunan lainnya di atas panggung.',
    ],
  },
  {
    key: 'kunjungan-darul-falah',
    label: 'Kunjungan Ponpes Darul Falah',
    tahap: 'Kunjungan',
    acara: 'Kunjungan ke Ponpes Darul Falah',
    foto: [
      'Perbincangan di ruang belajar. Belajar tidak selalu nyaman, tapi selalu bermakna.',
      'Suasana pertemuan di ruang belajar.',
      'Obrolan bersama di ruang belajar.',
      'Suasana akrab saat berbincang.',
      'Diskusi bersama dalam kunjungan.',
    ],
  },
  {
    key: 'distribusi-kafarat',
    label: 'Distribusi Kafarat',
    tahap: 'Penyaluran',
    acara: 'Distribusi kafarat',
    tanggal: 'Februari 2026',
    foto: [
      'Paket diserahkan kepada warga di dekat rumahnya.',
      'Warga menerima paket di halaman rumah.',
      'Warga menerima paket di samping rumahnya.',
      'Dua warga menerima paket di teras rumah.',
      'Tim penyalur bersama warga di depan rumah.',
    ],
  },
  {
    key: 'packing-sembako',
    label: 'Packing Sembako',
    tahap: 'Persiapan paket',
    acara: 'Packing sembako',
    foto: [
      'Bahan makanan disortir untuk isi paket.',
      'Bahan makanan dibagi ke dalam kantong paket.',
      'Kantong paket mulai terkumpul di selasar.',
      'Kantong paket diisi secara bergantian.',
      'Minyak goreng dan makanan kaleng disiapkan untuk paket.',
      'Kantong paket diisi di samping kardus minyak goreng.',
      'Paket diisi satu per satu.',
      'Kantong paket yang sudah terisi dikumpulkan.',
      'Kantong paket ditata di lantai.',
      'Paket yang sudah dikemas, sebelum disalurkan.',
    ],
  },
  {
    key: 'wakaf-quran',
    ukuran: FOTO_WAKAF,
    label: 'Implementasi Wakaf Al-Qur\'an Alhidayah',
    tahap: 'Penyaluran',
    acara: 'Wakaf Al-Qur\'an Alhidayah',
    foto: [
      'Santri bersama mushaf Al-Qur\'an yang diterima.',
      'Foto bersama santri dengan mushaf Al-Qur\'an.',
    ],
  },
];

export interface CatatanKegiatan {
  /** Tanggal kegiatan berlangsung (YYYY-MM-DD), bukan tanggal artikel terbit. */
  tanggal: string;
  judul: string;
  ringkasan: string;
  /** Slug artikel laporannya di /artikel. */
  artikel: string;
}

// Kartu "Catatan Kegiatan" di beranda, terbaru di atas. Isinya mengikuti artikel
// laporannya. Kartu hanya tampil selama artikelnya terbit.
export const catatanKegiatan: CatatanKegiatan[] = [
  {
    tanggal: '2026-10-11',
    judul: 'Santunan 65 Anak Yatim bersama Ponpes Darul Falah',
    ringkasan: 'Santunan untuk 65 anak yatim, kolaborasi Aksi Baik Alhidayah dengan Pondok Pesantren Darul Falah Pasir Satu.',
    artikel: 'berbagi-kebahagiaan-65-anak-yatim-terima-santunan-dalam-kolaborasi-aksi-baik-alhidayah-dan-pondok-pesantren-darul-falah-pasir-satu',
  },
  {
    tanggal: '2026-09-20',
    judul: 'Pengajian Akbar dan Santunan 15 Anak Yatim',
    ringkasan: 'Lima belas anak yatim menerima beras, paket sembako, dan uang santunan dalam Pengajian Akbar.',
    artikel: '15-anak-yatim-terima-santunan-dalam-pengajian-akbar-bersama-yayasan-alhidayah',
  },
];

/** "Packing sembako" atau "Distribusi kafarat · Februari 2026". */
export const keterangan = (k: Pick<Kegiatan, 'acara' | 'tanggal'>) =>
  [k.acara, k.tanggal].filter(Boolean).join(' · ');

export const kegiatanImages = (k: Kegiatan) =>
  k.foto.map((caption, i) => ({
    src: `/kegiatan/${k.key}/${k.key}-${i + 1}.webp`,
    alt: `${k.tahap}: ${caption}`,
    caption,
    width: (k.ukuran ?? FOTO)[0],
    height: (k.ukuran ?? FOTO)[1],
  }));
