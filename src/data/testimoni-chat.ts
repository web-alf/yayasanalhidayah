// Foto/screenshot chat testimoni (potret) di section testimoni beranda.
//
// Cara menambah:
//   1. Simpan file di public/testimoni/ dengan nama chat-1.webp, chat-2.webp, ...
//      (berurutan dari 1, rasio potret, mis. screenshot WhatsApp).
//   2. Ubah `count` di bawah sesuai jumlah file.
//
// Selama count = 0, section menampilkan kotak penanda tempat kosong.
// Sebelum diunggah, samarkan nomor telepon, foto profil, dan nama lengkap
// pengirim pada screenshot kecuali sudah ada persetujuan mereka.
export const chatTestimoni = { count: 4, placeholderSlots: 4 };

export const chatImages = Array.from({ length: chatTestimoni.count }, (_, i) => ({
  src: `/testimoni/chat-${i + 1}.webp`,
  alt: `Pesan testimoni donatur ${i + 1}`,
}));
