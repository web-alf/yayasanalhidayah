import { DONASI_BASE } from './programs';

// Isi dropdown "Program" di navbar. Tautan mengarah ke halaman campaign donasi.
const UTM = '?utm_source=website&utm_medium=navbar';
const campaign = (slug: string) => `${DONASI_BASE}/${slug}${UTM}`;

export const navPrograms = [
  { label: 'Kafarat', href: campaign('jangan-biarkan-kafarat-sumpahmu-menggantung-hingga-hari-kiamat') },
  { label: 'Fidyah', href: campaign('tunaikan-fidyah-bersama-alhidayah') },
  { label: 'Wakaf Quran', href: campaign('siapkan-hadiah-terbaik-untuk-orangtua') },
  { label: 'Santunan Yatim', href: campaign('ikhtiarkan-doa-terbaik-hadirkan-kebahagiaan-bagi-anak-yatim') },
  { label: 'Sedekah Subuh', href: campaign('awali-pagi-dengan-sedekah') },
];
