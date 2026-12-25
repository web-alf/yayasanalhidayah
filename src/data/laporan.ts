// Distribution reports shown on /laporan, newest first. Figures come from the
// yayasan's report documents. Add a period here and it appears on /laporan, in the
// yearly summary and in the sitemap.

export interface LaporanRow {
  program: string;
  bentuk: string;
  jumlah: number;
  satuan: string;
  /** Funds used for distribution, in rupiah; null = not stated in the report yet. */
  dana: number | null;
}

export interface Laporan {
  slug: string;
  periode: string;
  tahun: number;
  rekap: LaporanRow[];
  /** Details of the distribution event. Its amount is the first row of `rekap`. */
  pelaksanaan: { tanggal: string; bentuk: string; penerima: string };
  /** Photo from public/kegiatan, only when it is from this event. */
  foto?: { src: string; alt: string };
  /** Slug of the news article about the event. */
  artikel?: string;
  /** Who approved the report and when. Without it the page says it is waiting for approval. */
  pengesahan?: { oleh: string; tanggal: string };
}

export const LOKASI = 'Kabupaten Bandung Barat, Jawa Barat';

export const laporanList: Laporan[] = [
  {
    slug: 'oktober-2026',
    periode: 'Oktober 2026',
    tahun: 2026,
    // The document's section B says 1.484 (September's figure). 650 is in its recap
    // and matches 65 children x 10 portions.
    rekap: [{ program: 'Kafarat', bentuk: 'Bantuan pangan', jumlah: 650, satuan: 'porsi', dana: 6_517_926 }],
    pelaksanaan: {
      tanggal: '2026-10-11',
      bentuk: 'Sembako',
      penerima: 'Anak yatim di wilayah Desa Tamanjaya, dalam acara kolaborasi dengan Pondok Pesantren Darul Falah Pasir Satu',
    },
    foto: { src: '/kegiatan/santunan-yatim/santunan-yatim-3.webp', alt: 'Foto bersama penerima santunan dengan bingkisan yayasan, 11 Oktober 2026' },
    artikel: 'berbagi-kebahagiaan-65-anak-yatim-terima-santunan-dalam-kolaborasi-aksi-baik-alhidayah-dan-pondok-pesantren-darul-falah-pasir-satu',
  },
  {
    slug: 'september-2026',
    periode: 'September 2026',
    tahun: 2026,
    rekap: [{ program: 'Kafarat', bentuk: 'Bantuan pangan', jumlah: 1484, satuan: 'porsi', dana: 11_117_500 }],
    pelaksanaan: {
      tanggal: '2026-09-20',
      bentuk: 'Sembako',
      penerima: 'Warga dhuafa dan anak yatim di wilayah Desa Bunijaya, dalam acara pengajian akbar',
    },
    artikel: '15-anak-yatim-terima-santunan-dalam-pengajian-akbar-bersama-yayasan-alhidayah',
  },
  {
    slug: 'april-2026',
    periode: 'April 2026',
    tahun: 2026,
    rekap: [{ program: 'Kafarat', bentuk: 'Bantuan pangan', jumlah: 804, satuan: 'porsi', dana: null }],
    pelaksanaan: { tanggal: '2026-04-08', bentuk: 'Sembako (beras dan telur)', penerima: 'Warga dhuafa di wilayah Desa Bunijaya' },
  },
  {
    slug: 'februari-2026',
    periode: 'Februari 2026',
    tahun: 2026,
    rekap: [
      { program: 'Kafarat', bentuk: 'Bantuan pangan', jumlah: 261, satuan: 'porsi', dana: 2_583_400 },
      { program: "Wakaf Al-Qur'an", bentuk: "Pengadaan Al-Qur'an ukuran A5", jumlah: 70, satuan: 'mushaf', dana: 3_742_621 },
    ],
    pelaksanaan: { tanggal: '2026-02-12', bentuk: 'Sembako', penerima: 'Warga dhuafa di wilayah Desa Bunijaya' },
    foto: { src: '/kegiatan/distribusi-kafarat/distribusi-kafarat-5.webp', alt: 'Tim penyalur bersama warga di depan rumah, Februari 2026' },
  },
];

export const jumlahDana = (rows: LaporanRow[]) => rows.reduce((n, r) => n + (r.dana ?? 0), 0);

export const angka = (n: number) => n.toLocaleString('id-ID');

export interface RingkasanTahun {
  tahun: number;
  program: LaporanRow[];
  total: number;
  /** Periods whose report has no fund figure yet, so the total leaves them out. */
  belumAda: string[];
}

/** Yearly totals per program, added up from the period reports. */
export function ringkasanTahunan(list: Laporan[] = laporanList): RingkasanTahun[] {
  return [...new Set(list.map((l) => l.tahun))].sort((a, b) => b - a).map((tahun) => {
    const reports = list.filter((l) => l.tahun === tahun);
    const program = new Map<string, LaporanRow>();
    for (const r of reports.flatMap((l) => l.rekap)) {
      const sum = program.get(r.program);
      program.set(r.program, sum ? { ...sum, jumlah: sum.jumlah + r.jumlah, dana: (sum.dana ?? 0) + (r.dana ?? 0) } : { ...r });
    }
    return {
      tahun,
      program: [...program.values()],
      total: jumlahDana(reports.flatMap((l) => l.rekap)),
      belumAda: reports.filter((l) => l.rekap.some((r) => r.dana == null)).map((l) => l.periode),
    };
  });
}
