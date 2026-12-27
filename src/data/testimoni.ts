// Donor testimonials (homepage and /kalkulator-kafarat). Donors are always
// anonymous: "Hamba Allah, Kota · Donatur <program>". Never add a name, and never
// say which violation a kafarat was for.

export interface Donatur {
  /** Leave out when the city is not known; never guess it. */
  kota?: string;
  /** Leave out when the message does not say which program it was. */
  program?: string;
}

export interface Testimoni extends Donatur {
  /** May contain <em>. */
  quote: string;
}

/** "Hamba Allah, Bandung · Donatur Kafarat"; without a program just "Hamba Allah". */
export const namaDonatur = ({ kota, program }: Donatur) =>
  `Hamba Allah${kota ? `, ${kota}` : ''}${program ? ` · Donatur ${program}` : ''}`;

/** "kafarat jima'" and "kafarat sumpah palsu" become "kafarat". */
export const tanpaJenisPelanggaran = (text: string) =>
  text.replace(/(kafarat)\s+(?:jima(?:['’]|&#39;)?|sumpah(?:\s+palsu)?|ila['’]?|d?zihar)(?!\p{L})/giu, '$1');

export const testimoniBeranda: Testimoni[] = [
  {
    program: "Wakaf Al-Qur'an",
    quote: 'Alhamdulillah, melalui wakaf mushaf ini saya bisa menghadiahkan <em>amal jariyah</em> untuk orang tua tercinta. Terima kasih atas program wakaf mushaf ini. Saya bersyukur diberi kesempatan menghadiahkan pahala yang tak terputus untuk orang tua tercinta. Semoga setiap ayat yang dibaca menjadi <em>cahaya</em> dan pahala yang terus mengalir untuk beliau.',
  },
  {
    program: "Wakaf Al-Qur'an",
    quote: 'Awalnya ragu, tapi setelah melihat laporan penyaluran dari Yayasan Aksara Alhidayah Indonesia, hati saya benar-benar <em>tenang</em>. Semoga wakaf ini menjadi amal jariyah bagi saya dan keluarga. Terima kasih Yayasan Aksara Alhidayah Indonesia membuat saya yakin, kebaikan kecil bisa <em>berdampak besar</em> bagi para santri.',
  },
  {
    program: 'Kafarat',
    quote: 'Alhamdulillah, melalui Yayasan Aksara Alhidayah Indonesia saya dimudahkan menunaikan <em>kafarat</em>. Semoga Allah menerima amal ini sebagai bentuk taubat dan perbaikan diri, hati saya terasa lebih <em>tenang</em> setelah menunaikan kewajiban ini.',
  },
  {
    program: 'Kafarat',
    quote: 'Alhamdulillah bisa menunaikan kafarat melalui Yayasan Aksara Alhidayah Indonesia, saya merasa sangat <em>terbantu</em> dengan adanya program kafarat ini. Penjelasannya jelas dan penyalurannya membantu <em>fakir miskin</em>.',
  },
  {
    program: 'Kafarat',
    quote: 'Alhamdulillah, melalui Yayasan Aksara Alhidayah Indonesia saya merasa <em>dimudahkan</em> menunaikan kafarat dengan benar. Terima kasih telah menjadi jalan taubat dan <em>kepedulian</em> kepada sesama.',
  },
];

export const testimoniKafarat: Testimoni[] = [
  { kota: 'Bandung', program: 'Kafarat', quote: 'Awalnya saya bingung cara menunaikan kafarat. Alhamdulillah dibantu tim Alhidayah sampai proses penyalurannya selesai.' },
  { kota: 'Jakarta', program: 'Kafarat', quote: 'Dokumentasinya jelas dan prosesnya cepat. Saya jadi lebih tenang karena kewajiban kafarat sudah ditunaikan.' },
];

// Chat screenshots: public/testimoni/chat-1.webp, chat-2.webp, … (600 x 1339), in
// this order. Write "Hamba Allah" as the contact name; cover the phone number, profile photo, amount and any mention
// of a violation before adding one. `program` = the program named in the chat.
const chat: Donatur[] = [
  { program: "Wakaf Al-Qur'an" },
  { program: 'Sedekah Istiqomah' },
  { program: "Wakaf Al-Qur'an" },
  {},
];

export const chatImages = chat.map((d, i) => ({
  src: `/testimoni/chat-${i + 1}.webp`,
  alt: `Tangkapan layar pesan WhatsApp Hamba Allah ${i + 1}`,
  nama: namaDonatur(d),
}));
