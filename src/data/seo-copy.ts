import { ejaanBaku } from '../lib/ejaan';
import { capitalizeTitle, truncate } from '../lib/seo/variables';

// SEO titles and category descriptions kept in code.
// DRAFT: written by the web team until the copy from Tentaklik arrives.

/** Google cuts longer titles; lib/seo/head.ts also drops the site name past this. */
const MAX_TITLE = 70;

// Shorter versions of the articles' own titles, nothing added.
const ARTICLE_TITLES: Record<string, string> = {
  'panduan-lengkap-ramadhan-2027-7-persiapan-puasa-zakat-fidyah-dan-amalan': '7 Persiapan Ramadan 2027: Puasa, Zakat, Fidyah, dan Amalan',
  'panduan-ramadan-2027': 'Panduan Ramadan 2027: Persiapan, Puasa, Zakat, dan Fidyah',
  'ramadan-2027-tanggal-berapa': 'Kapan Ramadan 2027? Perkiraan Tanggal dan Cara Penetapannya',
  'berbagi-kebahagiaan-65-anak-yatim-terima-santunan-dalam-kolaborasi-aksi-baik-alhidayah-dan-pondok-pesantren-darul-falah-pasir-satu': '65 Anak Yatim Terima Santunan bersama Ponpes Darul Falah',
  'alhamdulillah-wakaf-al-quran-pertama-dari-donatur-yayasan-alhidayah-telah-sampai-di-pondok-pesantren-darul-falah': "Wakaf Al-Qur'an Pertama Telah Sampai di Ponpes Darul Falah",
  '15-anak-yatim-terima-santunan-dalam-pengajian-akbar-bersama-yayasan-alhidayah': '15 Anak Yatim Terima Santunan dalam Pengajian Akbar',
};

/**
 * <title> of an article. The CMS title wins once it is usable: at most 70
 * characters and not a bare lowercase keyword such as "kafarat sumpah".
 */
export function articleSeoTitle(a: { slug: string; title: string; meta_title?: string | null }): string {
  const usable = (t?: string | null) => Boolean(t && t.trim().length <= MAX_TITLE && /\p{Lu}/u.test(t));
  if (usable(a.meta_title)) return a.meta_title!.trim();
  return ARTICLE_TITLES[a.slug] ?? (usable(a.title) ? a.title.trim() : truncate(a.title, MAX_TITLE - 1));
}

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  evergreen: 'Artikel pilihan: cara membayar dan menghitung biaya kafarat sumpah, serta laporan bantuan bagi warga terdampak gempa di Flores, NTT.',
  kafarat: 'Panduan kafarat sumpah: jenis sumpah dalam Islam, perbedaan janji dan sumpah, serta langkah menyelesaikan kafarat yang belum dibayar.',
  ramadhan: 'Persiapan Ramadan 2027: perkiraan tanggal, checklist, panduan puasa, zakat, dan fidyah, serta amalan Rajab dan puasa Ayyamul Bidh.',
  'sedekah-anak-yatim': 'Laporan santunan anak yatim Yayasan Aksara Alhidayah Indonesia: tanggal kegiatan, jumlah penerima, dan foto penyalurannya.',
  'wakaf-quran': "Kabar penyaluran wakaf Al-Qur'an dari para donatur Yayasan Aksara Alhidayah Indonesia untuk santri di pondok pesantren.",
};

export const categoryDescription = (slug: string): string =>
  CATEGORY_DESCRIPTIONS[slug] ?? `Artikel kategori ${termName(slug)} dari Yayasan Aksara Alhidayah Indonesia.`;

/** "wakaf-quran" → "Wakaf Al-Qur'an". */
export const termName = (slug: string) => capitalizeTitle(ejaanBaku(slug.replace(/-/g, ' ')));
