// Content of /llms.txt: who the yayasan is, its legal data and its pillar
// programs. Deliberately NOT a dump of every campaign or article: those are
// reachable from /program and /artikel, and drown out the profile.
import { homePrograms } from '../../data/home-programs';
import { LEGAL_ROWS } from '../../data/legal';
import type { SeoSettings } from './settings';

const PROFILE =
  'Lembaga sosial keagamaan berbadan hukum di Kabupaten Bandung Barat yang menghimpun dan menyalurkan donasi untuk pendidikan Islam, penyediaan mushaf Al-Qur\'an, kafarat, fidyah, dan bantuan sosial.';

const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim();

export function buildLlmsTxt(s: SeoSettings): string {
  const site = s.site_url.replace(/\/+$/, '');
  const address = [s.address_street, s.address_locality, s.address_region, s.address_postal]
    .filter(Boolean)
    .join(', ');

  return [
    `# ${oneLine(s.org_name)}`,
    '',
    `> ${oneLine(s.llms_txt_description || PROFILE)}`,
    '',
    '## Profil',
    '',
    '- Visi: Menjadi yayasan sosial dan keagamaan yang amanah, profesional, dan tepat sasaran dalam mengembangkan pendidikan Islam serta menghadirkan manfaat berkelanjutan bagi masyarakat.',
    '- Bidang: pendidikan santri penghafal Al-Qur\'an, penyediaan mushaf untuk wilayah pelosok, penyaluran kafarat dan fidyah, bantuan sosial, dan dakwah.',
    `- Tahun berdiri: ${s.org_founding_date}`,
    `- Alamat: ${address}`,
    `- WhatsApp: ${s.org_phone}`,
    '- Email: admin@yayasanalhidayah.com',
    ...s.social_profiles.map((url) => `- Media sosial: ${url}`),
    '',
    '## Legalitas',
    '',
    ...LEGAL_ROWS.map((r) => `- ${r.label}: ${r.value}`),
    '',
    '## Program Pilar',
    '',
    ...homePrograms.map((p) => `- [${p.tag}](${p.donasi_url}): ${p.summary}`),
    '',
    '## Halaman Utama',
    '',
    `- [Beranda](${site}/)`,
    `- [Tentang Kami](${site}/tentang-kami): visi, misi, legalitas, dan alamat`,
    `- [Program Donasi](${site}/program): daftar semua program donasi`,
    `- [FAQ](${site}/faq): cara berdonasi dan pertanyaan umum`,
    `- [Artikel](${site}/artikel): laporan kegiatan dan artikel keislaman`,
    '',
  ].join('\n');
}
