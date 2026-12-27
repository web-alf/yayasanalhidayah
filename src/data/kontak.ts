// Official contact details, used by /kontak and as the footer's fallback when the
// admin contact setting is empty.

export const KONTAK = {
  whatsapp: '6285177007772',
  whatsappTampil: '0851-7700-7772',
  email: 'admin@yayasanalhidayah.com',
  alamat: 'Kampung Pamokolan RT 03/01\nDesa Bunijaya, Kec. Gununghalu\nKabupaten Bandung Barat, Jawa Barat 40565',
  /** Same wording as the FAQ. Replace with exact hours once the yayasan sets them. */
  jamLayanan: 'Hari kerja',
  saluranWa: 'https://whatsapp.com/channel/0029VbBYQpSAe5VxXRf9Fi09',
  facebook: 'https://www.facebook.com/aksibaikalhidayah/',
  instagram: 'https://www.instagram.com/aksibaikalhidayah',
} as const;

// Kampung Pamokolan (Google plus code X7CF+G2M). A point, not a search by name:
// Google Maps resolves the yayasan's name to an unrelated place near Jakarta.
export const LOKASI_PETA = { lat: '-7.0287', lng: '107.2726' } as const;
const TITIK = `${LOKASI_PETA.lat},${LOKASI_PETA.lng}`;
export const PETA_EMBED = `https://www.google.com/maps?q=${TITIK}&z=15&hl=id&output=embed`;
export const PETA_LINK = `https://www.google.com/maps/search/?api=1&query=${TITIK}`;
