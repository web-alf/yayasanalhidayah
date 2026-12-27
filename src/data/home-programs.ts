// The yayasan's pillar programs: the only programs shown on the homepage and on
// /program (hardcoded, not from the CMS / WP sync). Keep it at 5 to 7. The other
// campaigns stay reachable on the donation site and through their own links.
// Images live in public/fav-program/ (2:1 banners).
//
// `body` blocks render in order: a string = paragraph, a string[] = bullet list.
import { FIDYAH_NOMINAL, FIDYAH_WAJIB } from './fidyah';
import { KONTAK } from './kontak';

export interface HomeProgram {
  tag: string;
  /** One neutral sentence for /llms.txt (not shown on the card). */
  summary: string;
  title: string;
  /** Without a banner the card shows the program name on a blue panel. */
  image?: string;
  /** File width; above 720 there is also a `-720.webp` copy next to it. */
  imageWidth?: number;
  alt?: string;
  body: (string | string[])[];
  /** Longer explanation, folded under `label` on the card. */
  note?: { label: string; body: string[] };
  cta: string;
  /** The main campaign page, or WhatsApp while a program has no campaign yet. */
  donasi_url: string;
}

export const homePrograms: HomeProgram[] = [
  {
    tag: 'Kafarat',
    summary: "Penunaian kafarat, antara lain karena melanggar sumpah atau pelanggaran puasa Ramadan yang mewajibkan kafarat.",
    title: 'Kafarat Sumpah & Kafarat Ramadan',
    image: '/fav-program/1.webp',
    imageWidth: 1280,
    alt: 'Tunaikan kafarat, raih ampunan dan taubat',
    body: [
      'Ada pelanggaran tertentu yang memiliki ketentuan kafarat dalam Islam, antara lain melanggar sumpah atas nama Allah dan pelanggaran tertentu saat puasa Ramadan.',
      'Jenis, ketentuan, dan cara perhitungannya dijelaskan di halaman program.',
    ],
    cta: 'Bayar Kafarat',
    donasi_url: 'https://donasi.yayasanalhidayah.com/campaign/raih-ampunan-dan-rahmat-dengan-bayar-kafarat',
  },
  {
    tag: 'Fidyah',
    summary: "Penunaian fidyah sebagai ganti puasa Ramadan bagi yang tidak mampu berpuasa karena uzur tertentu.",
    title: 'Lunasi Utang Puasa Anda dengan Membayar Fidyah',
    image: '/fav-program/2.webp',
    imageWidth: 1280,
    alt: 'Tunaikan fidyah bersama Al-Hidayah',
    body: [
      'Fidyah adalah denda pengganti puasa Ramadan bagi mereka yang tidak mampu menjalankannya karena uzur tertentu yang bersifat permanen atau menahun, antara lain:',
      FIDYAH_WAJIB,
      'Fidyah bukan pengganti qadha puasa bagi yang sakit sementara atau bepergian.',
      'Lewat fidyah, kewajiban tetap tertunaikan dan manfaatnya mengalir kepada saudara kita yang membutuhkan.',
    ],
    note: { label: 'Dasar nominal Rp60.000 per hari', body: FIDYAH_NOMINAL },
    cta: 'Bayar Fidyah',
    donasi_url: 'https://donasi.yayasanalhidayah.com/campaign/tunaikan-fidyah-bersama-alhidayah',
  },
  {
    tag: "Wakaf Al-Qur'an",
    summary: "Wakaf mushaf Al-Qur'an untuk santri yang membutuhkan.",
    title: 'Siapkan Hadiah Terbaik Untuk Bekal Akhirat',
    image: '/fav-program/3.webp',
    imageWidth: 600,
    alt: "Wakaf Al-Qur'an untuk santri",
    body: [
      'Masih banyak santri yang:',
      [
        'Mengaji dengan mushaf yang lusuh dan sobek',
        'Bergantian karena jumlah mushaf sangat terbatas',
        'Belum memiliki Al-Qur\'an sendiri',
      ],
      'Mereka membutuhkan bantuan kita, dan wakaf Anda bisa menjadi jawabannya.',
    ],
    cta: 'Ikut Berwakaf',
    donasi_url: 'https://donasi.yayasanalhidayah.com/campaign/siapkan-hadiah-terbaik-untuk-orangtua',
  },
  {
    tag: 'Santunan Anak Yatim',
    summary: "Santunan dan kepedulian bagi anak yatim.",
    title: 'Ikhtiarkan Doa Terbaik untuk Anak, Hadirkan Kebahagiaan bagi Anak Yatim',
    image: '/fav-program/4.webp',
    imageWidth: 1280,
    alt: 'Ikhtiarkan doa terbaik untuk anak tercinta, berbagi untuk anak yatim',
    body: [
      'Rasulullah ﷺ bersabda: “Aku dan orang yang menanggung anak yatim (kedudukannya) di surga seperti ini.” (HR. Bukhari, no. 6005) Beliau mengisyaratkan jari telunjuk dan jari tengah serta merenggangkan sedikit keduanya.',
      'Hadis ini mengingatkan kita tentang keutamaan menyantuni dan memperhatikan anak yatim. Mari ambil bagian dalam kebaikan ini melalui apa yang mampu kita berikan.',
    ],
    cta: 'Ikut Bersedekah',
    donasi_url: 'https://donasi.yayasanalhidayah.com/campaign/ikhtiarkan-doa-terbaik-hadirkan-kebahagiaan-bagi-anak-yatim',
  },
  {
    tag: 'Sedekah Subuh',
    summary: "Sedekah di awal hari untuk membantu sesama.",
    title: 'Awali Pagi dengan Sedekah, Raih Keberkahan Sepanjang Hari',
    image: '/fav-program/5.webp',
    imageWidth: 898,
    alt: 'Sedekah Subuh, awali pagi dengan sedekah',
    body: [
      'Subuh bukan hanya awal dari sebuah hari.',
      'Di tengah kesibukan yang akan dimulai, kita memiliki kesempatan untuk mengawali hari dengan sebuah kebaikan.',
      'Melalui Sedekah Subuh, kita belajar menyisihkan sebagian rezeki untuk berbagi dan menghadirkan manfaat bagi sesama.',
    ],
    cta: 'Ikut Bersedekah',
    donasi_url: 'https://donasi.yayasanalhidayah.com/campaign/awali-pagi-dengan-sedekah',
  },
  {
    tag: 'Sedekah Istiqomah',
    summary: 'Sedekah yang ditunaikan secara rutin sesuai kemampuan.',
    title: 'Sedekah Rutin Sesuai Kemampuan Anda',
    body: [
      'Istiqomah berarti teguh dan terus-menerus.',
      'Melalui Sedekah Istiqomah, Anda menyisihkan sebagian rezeki secara rutin, dengan jumlah yang sesuai kemampuan.',
      'Untuk mengikuti program ini, silakan hubungi admin kami melalui WhatsApp.',
    ],
    cta: 'Hubungi Admin',
    donasi_url: `https://wa.me/${KONTAK.whatsapp}?text=${encodeURIComponent("Assalamu'alaikum, saya ingin mengikuti program Sedekah Istiqomah.")}`,
  },
];

/** The one program count shown on the homepage, /program and /tentang-kami. */
export const PROGRAM_COUNT = homePrograms.length;
