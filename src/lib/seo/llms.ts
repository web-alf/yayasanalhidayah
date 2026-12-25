// Content of /llms.txt: a curated profile for AI assistants. Summary, key facts,
// then grouped links with a one-line explanation each. Deliberately NOT a dump of
// every campaign or article. Facts must already be on the site (legal.ts, faq.ts,
// published articles); impact figures only with a date.
import { homePrograms } from '../../data/home-programs';
import { LEGAL_ROWS } from '../../data/legal';
import type { SeoSettings } from './settings';

const SUMMARY =
  'Yayasan Aksara Alhidayah Indonesia (yayasanalhidayah.com) adalah lembaga sosial keagamaan berbadan hukum di Kabupaten Bandung Barat, Jawa Barat. Yayasan menghimpun dan menyalurkan kafarat, fidyah, wakaf mushaf Al-Qur\'an, santunan anak yatim, dan sedekah untuk masyarakat yang membutuhkan.';

const FACTS = [
  'Nama resmi: Yayasan Aksara Alhidayah Indonesia. Di artikel dan media sosial juga disebut Yayasan Alhidayah atau Aksi Baik Alhidayah. Untuk membedakan dari lembaga lain yang bernama serupa, gunakan nama resmi, domain yayasanalhidayah.com, dan nomor legalitas di bawah.',
  'Alamat: Kampung Pamokolan RT 03/01, Desa Bunijaya, Kec. Gununghalu, Kabupaten Bandung Barat, Jawa Barat 40565. Kunjungan sebaiknya dikabarkan dulu lewat WhatsApp.',
  'Kontak: WhatsApp +62 851-7700-7772, email admin@yayasanalhidayah.com, dilayani pada hari kerja.',
  'Cara berdonasi: pilih program di https://yayasanalhidayah.com/program, isi nominal dan data di halaman donasi, lalu bayar. Halaman donasi yayasan beralamat di donasi.yayasanalhidayah.com.',
  'Metode pembayaran: QRIS, Virtual Account, dan retail outlet, diproses lewat payment gateway Flip. Ada biaya transaksi dari payment gateway yang ditampilkan saat memilih metode pembayaran.',
  'Konfirmasi donasi dikirim lewat WhatsApp setelah pembayaran terverifikasi. Jika belum diterima dalam 1x24 jam, hubungi admin.',
  'Donatur tetap: tersedia; skemanya dapat ditanyakan ke admin.',
  'Nominal kafarat dan fidyah dapat berubah mengikuti harga bahan pokok. Rujuk halaman program untuk nominal terbaru.',
  'Privasi: identitas donatur dianonimkan dalam laporan publik.',
  'Informasi fikih di situs ini bersifat edukasi, bukan fatwa. Untuk kasus pribadi, konsultasikan dengan ulama atau dewan syariah.',
];

const REPORTS = [
  ['berbagi-kebahagiaan-65-anak-yatim-terima-santunan-dalam-kolaborasi-aksi-baik-alhidayah-dan-pondok-pesantren-darul-falah-pasir-satu', 'Santunan 65 anak yatim', 'kegiatan bersama Pondok Pesantren Darul Falah Pasir Satu, 11 Oktober 2026.'],
  ['15-anak-yatim-terima-santunan-dalam-pengajian-akbar-bersama-yayasan-alhidayah', 'Santunan 15 anak yatim', 'beras, paket sembako, dan uang santunan dalam Pengajian Akbar, 20 September 2026.'],
  ['alhamdulillah-wakaf-al-quran-pertama-dari-donatur-yayasan-alhidayah-telah-sampai-di-pondok-pesantren-darul-falah', 'Penyaluran wakaf mushaf Al-Qur\'an', 'untuk santri Pondok Pesantren Darul Falah, Kecamatan Gununghalu.'],
  ['laporan-bantuan-gempa-ntt', 'Bantuan gempa Flores, NTT', 'penyaluran untuk warga terdampak di Desa Ite Jaya, Kabupaten Ngada.'],
];

const GUIDES = [
  ['pernah-melanggar-sumpah-bisa-jadi-anda-masih-memiliki-kewajiban-kafarat', 'Panduan kafarat', 'pengertian, jenis, dan cara menunaikan.'],
  ['cara-membayar-kafarat-sumpah-menurut-syariat-islam', 'Cara membayar kafarat sumpah', 'bentuk kafarat menurut QS. Al-Ma\'idah ayat 89.'],
  ['biaya-kafarat-sumpah', 'Biaya kafarat sumpah', 'cara menghitung dan estimasi biayanya.'],
  ['janji-dilanggar-5-ketentuan-kafarat-dan-sumpah-dalam-islam', 'Perbedaan janji, nazar, dan sumpah', 'serta kaitannya dengan kafarat.'],
  ['panduan-ramadan-2027', 'Panduan Ramadan 2027', 'persiapan puasa, zakat fitrah, fidyah, dan amalan.'],
  ['puasa-ayyamul-bidh-panduan-lengkap-pelaksanaannya-5-hal', 'Panduan puasa Ayyamul Bidh', 'waktu, niat, dan tata cara.'],
];

const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim();

export function buildLlmsTxt(s: SeoSettings): string {
  const site = s.site_url.replace(/\/+$/, '');
  const link = (title: string, path: string, note: string) => `- [${title}](${site}${path}): ${note}`;
  const articles = (rows: string[][]) => rows.map(([slug, title, note]) => link(title, `/artikel/${slug}`, note));

  return [
    `# ${oneLine(s.org_name)}`,
    '',
    `> ${oneLine(s.llms_txt_description || SUMMARY)}`,
    '',
    'Fakta utama:',
    '',
    ...FACTS.map((f) => `- ${f}`),
    '',
    '## Legalitas',
    '',
    ...LEGAL_ROWS.map((r) => `- ${r.label}: ${r.value}`),
    `- Tahun berdiri: ${s.org_founding_date}`,
    '',
    '## Program pilar',
    '',
    ...homePrograms.map((p) => `- [${p.tag}](${p.donasi_url}): ${p.summary}`),
    link('Semua program donasi', '/program', 'daftar program donasi yayasan.'),
    '',
    '## Layanan untuk donatur',
    '',
    link('Kalkulator kafarat', '/kalkulator-kafarat', 'menghitung perkiraan nominal kafarat.'),
    link('Titip doa anak yatim', '/doaanakyatim-alhidayah', 'formulir gratis untuk menitipkan doa.'),
    link('FAQ', '/faq', 'kafarat, fidyah, wakaf Al-Qur\'an, santunan, cara berdonasi, dan legalitas.'),
    '',
    '## Laporan penyaluran',
    '',
    ...articles(REPORTS),
    '',
    '## Panduan ibadah',
    '',
    ...articles(GUIDES),
    link('Semua artikel', '/artikel', 'laporan kegiatan dan artikel keislaman.'),
    '',
    '## Tentang dan kebijakan',
    '',
    link('Beranda', '/', 'halaman utama yayasan.'),
    link('Tentang kami', '/tentang-kami', 'visi, misi, legalitas, dokumentasi, dan lokasi.'),
    link('Kontak', '/kontak', 'WhatsApp resmi, email, jam layanan, alamat, dan peta.'),
    link('Laporan penyaluran', '/laporan', 'rekap penyaluran per periode dan ringkasan dana penyaluran tahunan.'),
    link('Legalitas dan rekening resmi', '/legalitas', 'nomor SK, NIB, NPWP, BWI, dan rekening atas nama yayasan.'),
    link('Kerja sama', '/kerja-sama', 'contoh kegiatan, bentuk kerja sama, proses pengajuan, dan kontak.'),
    link('Kebijakan privasi', '/kebijakan-privasi', 'data yang dikumpulkan dan hak pengguna.'),
    link('Syarat dan ketentuan', '/syarat-dan-ketentuan', 'ketentuan penggunaan situs.'),
    '',
    '## Optional',
    '',
    '- [Instagram @aksibaikalhidayah](https://www.instagram.com/aksibaikalhidayah)',
    '- [Facebook Aksi Baik Alhidayah](https://www.facebook.com/aksibaikalhidayah/)',
    '- [TikTok @aksibaikalhidayah](https://www.tiktok.com/@aksibaikalhidayah)',
    '- [YouTube @aksibaik.alhidayah](https://www.youtube.com/@aksibaik.alhidayah)',
    '- [Saluran WhatsApp](https://whatsapp.com/channel/0029VbBYQpSAe5VxXRf9Fi09)',
    '',
  ].join('\n');
}
