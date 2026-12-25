// FAQ page content (/faq). Hardcoded, author-controlled HTML (rendered with
// set:html) — never put user input here. `answer` is also stripped to plain
// text for the FAQPage JSON-LD.
//
// NOTE: answers touching fiqh (kafarat/fidyah rulings, nominal, keabsahan)
// should be reviewed by the yayasan's dewan syariah before changes.

export interface FaqItem {
  q: string;
  /** Extra search keywords (not shown). */
  keywords: string;
  answer: string;
}

export interface FaqSection {
  id: string;
  tab: string;
  title: string; // may contain <em>
  items: FaqItem[];
}

import { LEGAL_ROWS } from './legal';

export const WA_NUMBER = '6285177007772';
export const IG_URL = 'https://www.instagram.com/aksibaikalhidayah?dmpr=MW9lYnJhY3NsZ2E3Yw==';

export const faqSections: FaqSection[] = [
  {
    id: 'umum',
    tab: 'Umum',
    title: 'Tentang <em>Kami</em>',
    items: [
      {
        q: 'Apa itu Yayasan Aksara Alhidayah Indonesia?',
        keywords: 'lembaga sosial keagamaan',
        answer: 'Yayasan Aksara Alhidayah Indonesia adalah lembaga sosial dan keagamaan yang berpusat di Kabupaten Bandung Barat, Jawa Barat. Kami bergerak dalam penyaluran <strong>kafarat, fidyah, wakaf mushaf Al-Qur\'an,</strong> serta bantuan sosial kepada fakir miskin, anak yatim, dan pegiat dakwah. Setiap amanah yang dititipkan disalurkan langsung kepada penerima yang benar-benar membutuhkan.',
      },
      {
        q: 'Apakah Yayasan Aksara Alhidayah sudah legal dan berbadan hukum?',
        keywords: 'legal resmi berbadan hukum sk kemenkumham ahu nib npwp bwi wakaf',
        answer: `Ya, yayasan kami telah <strong>berbadan hukum resmi</strong> berdasarkan:<ul>${LEGAL_ROWS.map((r) => `<li>${r.label}: <strong>${r.value}</strong></li>`).join('')}</ul>Anda dapat memverifikasi data legalitas ini melalui situs resmi Kemenkumham atau menghubungi tim kami langsung.`,
      },
      {
        q: 'Di mana lokasi Yayasan Aksara Alhidayah?',
        keywords: 'lokasi kantor alamat bandung barat',
        answer: 'Yayasan kami berlokasi di:<br><br><strong>Kampung Pamokolan RT 03/01, Desa Bunijaya, Kec. Gununghalu, Kabupaten Bandung Barat, Jawa Barat 40565.</strong><br><br>Untuk kunjungan langsung, harap menghubungi kami terlebih dahulu melalui WhatsApp di <strong>085177007772</strong> agar dapat disambut dengan baik.',
      },
      {
        q: 'Bagaimana cara menghubungi Yayasan Aksara Alhidayah?',
        keywords: 'kontak whatsapp email instagram',
        answer: `Anda dapat menghubungi kami melalui:<ul><li>📱 <strong>WhatsApp Admin:</strong> <a href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener noreferrer">085177007772</a></li><li>📧 <strong>Email:</strong> <a href="mailto:admin@yayasanalhidayah.com">admin@yayasanalhidayah.com</a></li><li>📸 <strong>Instagram:</strong> <a href="${IG_URL}" target="_blank" rel="noopener noreferrer">@aksibaikalhidayah</a></li></ul>Tim kami siap melayani pertanyaan Anda pada hari kerja, insya Allah.`,
      },
    ],
  },
  {
    id: 'kafarat',
    tab: 'Kafarat',
    title: 'Program <em>Kafarat</em>',
    items: [
      {
        q: 'Apa itu kafarat dan apa saja jenisnya?',
        keywords: 'pengertian definisi jenis sumpah jima\' ramadan',
        answer: "Kafarat adalah <strong>denda atau tebusan dalam Islam</strong> atas pelanggaran tertentu sebagai bentuk penebusan dosa dan tanda taubat. Program kafarat yang kami fasilitasi meliputi:<ul><li><strong>Kafarat Sumpah</strong> — bagi yang melanggar sumpah atas nama Allah</li><li><strong>Kafarat Jima'</strong> — bagi yang melakukan hubungan suami istri saat berpuasa di siang hari Ramadan</li></ul>Untuk pertanyaan mengenai jenis kafarat lainnya, silakan berkonsultasi dengan ulama atau dewan syariah.",
      },
      {
        q: 'Berapa nominal kafarat sumpah yang harus dibayarkan?',
        keywords: 'nominal biaya memberi makan orang miskin puasa',
        answer: 'Kafarat sumpah memiliki tiga pilihan yang dapat dipilih sesuai kemampuan:<ul><li>Memberi makan <strong>10 orang miskin</strong>, atau</li><li>Memberi pakaian kepada <strong>10 orang miskin</strong>, atau</li><li>Memerdekakan seorang hamba sahaya (tidak berlaku di masa sekarang)</li></ul>Jika tidak mampu ketiganya, berpuasa <strong>3 hari berturut-turut</strong>. Nominal rupiah mengikuti harga bahan pokok yang berlaku. Silakan cek <a href="/program">halaman program donasi</a> kami untuk nominal terkini.',
      },
      {
        q: 'Kepada siapa kafarat yang saya titipkan akan disalurkan?',
        keywords: 'cara penyaluran fakir miskin',
        answer: 'Kafarat Anda disalurkan langsung kepada <strong>fakir miskin yang memenuhi syarat penerima</strong>, sesuai ketentuan syariat Islam. Penyaluran dilakukan secara terverifikasi oleh tim kami di lapangan. Dokumentasi penyaluran akan kami bagikan kepada Anda sebagai bentuk amanah dan keterbukaan.',
      },
      {
        q: 'Apakah kafarat yang dibayarkan melalui yayasan sah secara syariat?',
        keywords: 'diterima sah syariat fikih',
        answer: 'Penyaluran kafarat melalui lembaga yang dipercaya sebagai wakil penyaluran yang amanah <strong>diperbolehkan dan diakui dalam fikih Islam</strong>, dengan syarat penerima memenuhi kriteria yang sesuai syariat. Yayasan kami memastikan setiap penyaluran dilakukan sesuai prinsip syariah. Untuk kepastian lebih lanjut, Anda dapat berkonsultasi dengan ustadz atau ulama kepercayaan Anda.',
      },
    ],
  },
  {
    id: 'fidyah',
    tab: 'Fidyah',
    title: 'Program <em>Fidyah</em>',
    items: [
      {
        q: 'Apa itu fidyah dan siapa yang wajib membayarnya?',
        keywords: 'wajib membayar lansia sakit hamil menyusui',
        answer: 'Fidyah adalah <strong>denda pengganti puasa Ramadan</strong> bagi mereka yang tidak mampu menjalankannya karena uzur tertentu yang bersifat permanen atau menahun. Yang wajib membayar fidyah antara lain:<ul><li>Lansia (orang tua renta) yang tidak mampu berpuasa</li><li>Orang sakit yang sulit atau tidak mungkin sembuh</li><li>Ibu hamil atau menyusui yang khawatir atas kondisi diri/bayi (menurut sebagian ulama)</li></ul>Fidyah <strong>bukan pengganti qadha puasa</strong> bagi yang sakit sementara atau bepergian.',
      },
      {
        q: 'Berapa nominal fidyah yang harus dibayarkan per hari puasa?',
        keywords: 'nominal per hari mud makanan pokok',
        answer: 'Fidyah ditunaikan sebesar <strong>1 mud makanan pokok</strong> per hari puasa yang ditinggalkan. Nilainya setara dengan makanan yang dapat mengenyangkan satu orang miskin untuk satu hari. Nominal rupiah dapat berbeda tiap tahun mengikuti harga bahan pokok. Silakan kunjungi <a href="/program">halaman program donasi</a> kami untuk nominal fidyah yang berlaku saat ini.',
      },
      {
        q: 'Bagaimana jika saya punya utang puasa bertahun-tahun yang belum ditunaikan fidyahnya?',
        keywords: 'utang puasa belum dibayar bertahun tahun lama',
        answer: 'Fidyah dapat ditunaikan sekaligus untuk seluruh utang puasa meskipun sudah bertahun-tahun. <strong>Hitung total hari puasa yang ditinggalkan</strong>, lalu kalikan dengan nominal fidyah per hari yang berlaku saat ini.',
      },
    ],
  },
  {
    id: 'wakaf',
    tab: 'Wakaf Al-Qur\'an',
    title: 'Wakaf <em>Al-Qur\'an</em>',
    items: [
      {
        q: 'Bagaimana program Wakaf Mushaf Al-Qur\'an Alhidayah bekerja?',
        keywords: 'wakaf Al-Qur\'an mushaf cara kerja santri pesantren tpq',
        answer: 'Program Wakaf Mushaf Al-Qur\'an kami menyalurkan mushaf kepada <strong>santri di pesantren, TPQ, dan masjid yang kekurangan mushaf</strong>, terutama di daerah pelosok. Alurnya sederhana:<ul><li>Anda berdonasi sesuai nominal wakaf mushaf</li><li>Tim kami membeli dan mendistribusikan mushaf secara langsung</li><li>Dokumentasi penyaluran dibagikan sebagai laporan amanah</li></ul>Setiap huruf Al-Qur\'an yang dibaca dari mushaf wakaf Anda menjadi pahala jariyah yang terus mengalir, insya Allah.',
      },
      {
        q: 'Ke mana saja mushaf Al-Qur\'an wakaf akan disalurkan?',
        keywords: 'untuk siapa disalurkan kemana pelosok',
        answer: 'Mushaf disalurkan kepada:<ul><li>Santri pesantren yang kekurangan mushaf</li><li>TPQ dan majelis taklim di pelosok desa</li><li>Masjid dan musalla yang belum memiliki mushaf mencukupi</li></ul>Prioritas penerima adalah lembaga dengan keterbatasan akses dan ekonomi. Setiap penyaluran didokumentasikan dan dapat Anda lihat di website serta media sosial kami.',
      },
      {
        q: 'Bolehkah wakaf Al-Qur\'an diniatkan atas nama orang tua atau orang yang sudah wafat?',
        keywords: 'atas nama orang lain orang tua hadiah amal jariyah',
        answer: '<strong>Ya, boleh.</strong> Wakaf Al-Qur\'an dapat diniatkan atas nama orang tua, saudara, atau orang yang sudah wafat sekalipun. Ini adalah salah satu bentuk amal jariyah terbaik yang pahalanya terus mengalir. Cukup tuliskan nama yang Anda niatkan saat berdonasi — insya Allah kami catat dan doakan bersama.',
      },
    ],
  },
  {
    id: 'yatim',
    tab: 'Santunan Yatim',
    title: 'Santunan <em>Anak Yatim</em>',
    items: [
      {
        q: 'Siapa saja yang menjadi penerima santunan anak yatim?',
        keywords: 'untuk siapa kriteria penerima',
        answer: 'Santunan disalurkan kepada <strong>anak-anak yatim</strong> (yang telah kehilangan ayah sebelum baligh) yang berada dalam kondisi kurang mampu di wilayah sekitar Bandung Barat dan daerah jangkauan program kami. Verifikasi penerima dilakukan langsung oleh tim lapangan untuk memastikan bantuan tepat sasaran.',
      },
      {
        q: 'Dalam bentuk apa santunan anak yatim diberikan?',
        keywords: 'bentuk uang sembako perlengkapan',
        answer: 'Santunan dapat berupa <strong>dana tunai, sembako, perlengkapan belajar,</strong> atau kebutuhan lain yang disesuaikan dengan kondisi penerima. Kami memastikan bantuan benar-benar menyentuh kebutuhan hari ini, bukan hanya seremonial.',
      },
    ],
  },
  {
    id: 'donasi',
    tab: 'Cara Donasi',
    title: 'Cara <em>Berdonasi</em>',
    items: [
      {
        q: 'Bagaimana cara berdonasi atau membayar kafarat/fidyah melalui Alhidayah?',
        keywords: 'cara donasi bayar langkah proses',
        answer: `Caranya mudah:<ul><li>Buka halaman program di <a href="/program"><strong>yayasanalhidayah.com/program</strong></a></li><li>Pilih program yang sesuai (Kafarat, Fidyah, Wakaf Al-Qur'an, dll.), lalu klik <strong>Titipkan amanah</strong> untuk membuka halaman donasinya</li><li>Masukkan nominal dan data Anda</li><li>Selesaikan pembayaran melalui <strong>QRIS, Virtual Account, atau Retail Outlet</strong></li><li>Konfirmasi otomatis dikirim setelah pembayaran terverifikasi</li></ul>Butuh panduan? Hubungi kami di WhatsApp <a href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener noreferrer"><strong>085177007772</strong></a>.`,
      },
      {
        q: 'Metode pembayaran apa saja yang tersedia?',
        keywords: 'metode pembayaran transfer qris virtual account retail',
        answer: 'Kami menerima pembayaran melalui berbagai metode yang aman dan mudah:<ul><li><span class="faq-chip">QRIS</span> — scan &amp; bayar dari semua e-wallet</li><li><span class="faq-chip">Virtual Account</span> — transfer via ATM atau mobile banking</li><li><span class="faq-chip">Retail Outlet</span> — Alfamart, Indomaret, dan lainnya</li></ul>Semua transaksi diproses melalui <strong>Flip</strong> sebagai payment gateway yang terpercaya.',
      },
      {
        q: 'Bagaimana saya tahu donasi saya sudah diterima?',
        keywords: 'aman terverifikasi konfirmasi bukti lunas paid status',
        answer: 'Setelah pembayaran selesai, status donasi Anda akan <strong>otomatis diperbarui ke "Lunas"</strong> melalui sistem verifikasi mutasi bank kami. Anda juga akan menerima konfirmasi melalui WhatsApp. Jika dalam 1×24 jam belum ada konfirmasi, silakan hubungi admin kami.',
      },
      {
        q: 'Apakah saya bisa menjadi donatur tetap atau rutin?',
        keywords: 'donasi rutin bulanan tetap donatur',
        answer: '<strong>Tentu saja.</strong> Dengan menjadi donatur tetap, Anda ikut menjaga agar program kebaikan ini berjalan berkelanjutan — kafarat tersalurkan tepat waktu, mushaf menjangkau lebih banyak santri. Silakan kunjungi <a href="/program">halaman program</a> kami atau hubungi admin untuk informasi lebih lanjut tentang skema donatur tetap.',
      },
    ],
  },
  {
    id: 'transparansi',
    tab: 'Transparansi',
    title: 'Transparansi &amp; <em>Kepercayaan</em>',
    items: [
      {
        q: 'Bagaimana saya bisa memastikan donasi saya tersalurkan dengan benar?',
        keywords: 'laporan penyaluran transparansi dokumentasi bukti',
        answer: 'Kami berkomitmen pada <strong>transparansi penuh</strong>:<ul><li>Dokumentasi foto dan video setiap kegiatan penyaluran dipublikasikan di website dan Instagram</li><li>Laporan penyaluran dikirimkan berkala kepada donatur, dan rekap per periode bisa dibaca di halaman <a href="/laporan">Laporan</a></li><li>Anda dapat menghubungi kami kapan saja untuk meminta laporan spesifik</li></ul>Prinsip kami: setiap amanah yang Anda titipkan wajib bisa dipertanggungjawabkan.',
      },
      {
        q: 'Apakah data pribadi saya aman?',
        keywords: 'data pribadi privasi donatur keamanan',
        answer: '<strong>Ya, data Anda kami jaga dengan serius.</strong> Kami tidak membagikan informasi pribadi donatur kepada pihak ketiga tanpa izin. Dalam laporan publik, identitas donatur dianonimkan ("Hamba Allah", inisial, atau "Donatur dari Kota X"). <a href="/kebijakan-privasi">Kebijakan privasi</a> lengkap tersedia di website kami.',
      },
      {
        q: 'Bagaimana kebijakan dana operasional di Alhidayah?',
        keywords: 'kebijakan dana operasional alokasi persen 50% penyaluran program',
        answer: 'Dalam pengelolaan dana program, Alhidayah menetapkan alokasi sebesar <strong>50% dari total dana yang terkumpul untuk mendukung kebutuhan operasional program</strong>. Alokasi ini digunakan untuk menunjang proses pengelolaan amanah, mulai dari administrasi, pendataan dan verifikasi penerima manfaat, pengadaan kebutuhan program, koordinasi lapangan, hingga pelaksanaan dan pelaporan kegiatan.<br/><br/>Sementara itu, <strong>50% lainnya</strong> dialokasikan untuk pemenuhan kebutuhan utama program dan penyaluran manfaat kepada penerima yang sesuai dengan ketentuan masing-masing program.',
      },
      {
        q: 'Apakah ada biaya administrasi atau potongan dari donasi saya?',
        keywords: 'biaya administrasi potongan donasi fee',
        answer: '<strong>Ya.</strong> Sebesar 50% dari dana program yang terkumpul dialokasikan untuk kebutuhan operasional program, sebagaimana dijelaskan pada kebijakan dana operasional di atas. Selain itu, terdapat biaya transaksi kecil dari payment gateway (Flip) yang bersifat standar industri. Detail biaya dapat dilihat pada halaman donasi saat memilih metode pembayaran. Yayasan kami tidak mengambil keuntungan pribadi dari dana yang diamanahkan.',
      },
      {
        q: 'Pertanyaan saya tidak ada di sini. Ke mana saya harus bertanya?',
        keywords: 'tidak ada belum terjawab hubungi',
        answer: `Silakan hubungi kami langsung melalui <a href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener noreferrer"><strong>WhatsApp di 085177007772</strong></a> atau email ke <a href="mailto:admin@yayasanalhidayah.com"><strong>admin@yayasanalhidayah.com</strong></a>. Tim kami dengan senang hati akan menjawab pertanyaan Anda, insya Allah. <em>Barakallahu fiikum.</em>`,
      },
    ],
  },
];

/** Plain-text version of an answer (for JSON-LD). */
export function faqPlainText(html: string): string {
  return html
    .replace(/<li>/g, '\n• ')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
