export interface Program {
  title: string;
  category: 'Kafarat' | 'Fidyah' | 'Kemanusiaan';
  tag: string;
  slug: string;
  image: string;
  alt: string;
  description: string;
}

export const DONASI_BASE = 'https://donasi.yayasanalhidayah.com/campaign';
export const donasiUrl = (slug: string) => `${DONASI_BASE}/${slug}`;

// Ordered newest-first (matches the DonasiAja admin order, latest campaign on top).
export const programs: Program[] = [
  {
    title: 'Kewajiban Itu Tidak Hilang Meski Sudah Lama Berlalu',
    category: 'Kafarat',
    tag: 'Kafarat',
    slug: 'kewajiban-itu-tidak-hilang-meski-sudah-lama-berlalu',
    image: '/program/program-kafarat-kewajiban.webp',
    alt: 'Kewajiban Kafarat yang Tidak Hilang',
    description: 'Sumpah yang terucap lalu terlanggar memiliki ketentuan kafarat. Penunaiannya dapat Anda titipkan melalui kampanye ini.',
  },
  {
    title: 'Dana Siaga Bencana: Siapkan Bantuan Sebelum Musibah Terjadi',
    category: 'Kemanusiaan',
    tag: 'Kemanusiaan',
    slug: 'dana-siaga-bencana',
    image: '/program/program-dana-siaga-bencana.webp',
    alt: 'Dana Siaga Bencana',
    description: 'Musibah datang tanpa aba-aba. Bersama Anda, kami siapkan dana siaga agar bantuan logistik, obat, dan kebutuhan pokok bisa bergerak cepat saat bencana terjadi.',
  },
  {
    title: 'Lunasi Utang Puasa Anda, Bayar Fidyah Anda!',
    category: 'Fidyah',
    tag: 'Fidyah',
    slug: 'tunaikan-fidyah-bersama-alhidayah',
    image: '/program/program-fidyah.webp',
    alt: 'Lunasi Utang Puasa Anda, Bayar Fidyah Anda!',
    description: 'Tidak mampu berpuasa karena sakit berkepanjangan atau usia lanjut? Tunaikan fidyah Anda — kami salurkan langsung kepada fakir miskin yang berhak menerimanya.',
  },
  {
    title: 'Allah Tidak Menutup Pintu Ampunan, Bahkan untuk Kesalahan yang Berat Sekalipun',
    category: 'Kafarat',
    tag: 'Kafarat',
    slug: 'allah-tidak-menutup-ampunan',
    image: '/program/program-kafarat-ampunan.webp',
    alt: 'Allah Tidak Menutup Pintu Ampunan',
    description: 'Sebesar apa pun kesalahan, pintu ampunan Allah selalu terbuka. Mulai langkah taubat dengan menunaikan kafarat, agar kembali suci di hadapan-Nya.',
  },
  {
    title: 'Raih Ampunan & Rahmat dengan Bayar Kafarat',
    category: 'Kafarat',
    tag: 'Kafarat',
    slug: 'raih-ampunan-dan-rahmat-dengan-bayar-kafarat',
    image: '/program/program-kafarat-rahmat.webp',
    alt: 'Raih Ampunan dan Rahmat dengan Bayar Kafarat',
    description: 'Setiap kafarat yang ditunaikan adalah jalan meraih ampunan sekaligus rahmat — menebus diri, sekaligus menolong saudara sesama yang berhak menerima.',
  },
  {
    title: 'Selesaikan Kafarat Sumpah Anda',
    category: 'Kafarat',
    tag: 'Kafarat',
    slug: 'jangan-biarkan-kafarat-sumpahmu-menggantung-hingga-hari-kiamat',
    image: '/program/program-kafarat-sumpah.webp',
    alt: 'Selesaikan Kafarat Sumpah Anda',
    description: 'Kafarat sumpah Anda dapat dititipkan melalui kampanye ini untuk disalurkan kepada yang berhak menerimanya.',
  },
  {
    title: 'Tebus Sumpah yang Pernah Anda Ucap',
    category: 'Kafarat',
    tag: 'Kafarat',
    slug: 'tebus-sumpah-yang-pernah-kamu-ucap',
    image: '/program/program-kafarat-tebus.webp',
    alt: 'Tebus Sumpah yang Pernah Anda Ucap',
    description: 'Pernah bersumpah atas nama Allah lalu melanggarnya? Tebus dengan kafarat yang kami salurkan langsung kepada mereka yang berhak menerimanya.',
  },
  {
    title: 'Sempurnakan Taubat Anda, Tunaikan Kafarat',
    category: 'Kafarat',
    tag: 'Kafarat',
    slug: 'sempurnakan-taubatmu-tunaikan-kafarat',
    image: '/program/program-kafarat.webp',
    alt: 'Sempurnakan Taubat Anda, Tunaikan Kafarat',
    description: 'Untuk Anda yang melanggar sumpah atas nama Allah SWT atau melakukan jima\' pada siang hari di bulan Ramadan, kafaratnya dapat ditunaikan melalui kampanye ini.',
  },
];

// Homepage section 03 shows the 3 newest campaigns.

export const categories = ['Kafarat', 'Fidyah', 'Kemanusiaan'] as const;
