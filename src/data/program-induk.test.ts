import { expect, test } from 'bun:test';
import { homePrograms } from './home-programs';
import { PROGRAM_INDUK, dbCategory, programInduk, type ProgramInduk } from './program-induk';
import { syncProgramsFromWP } from '../lib/wp/sync';

// Every campaign published on 24 Dec 2026, by parent program: [slug, title].
const CAMPAIGNS: Partial<Record<ProgramInduk, [string, string][]>> = {
  "Kafarat": [
    ["tunaikan-kafarat-sebelum-terlambat", "Tunaikan Kafarat Sebelum Terlambat"],
    ["melanggar-sumpah-tunaikan-kafarat", "Kafarat Sumpah: Ada Sumpah yang Dilanggar, Ada Kewajiban yang Harus Ditunaikan"],
    ["tunaikan-kafarat-jima-tebus-kesalahan", "Kafarat Jima: Masih Ada Kewajiban dari Ramadan Sebelumnya? Tunaikan Sekarang."],
    ["jangan-biarkan-kafarat-terus-menjadi-tanggungan", "Jangan Biarkan Kafarat Terus Menjadi Tanggungan"],
    ["kewajiban-itu-tidak-hilang-meski-sudah-lama-berlalu", "Kewajiban Itu Tidak Hilang Meski Sudah Lama Berlalu"],
    ["allah-tidak-menutup-ampunan", "Allah Tidak Menutup Pintu Ampunan, Bahkan untuk Kesalahan yang Berat Sekalipun"],
    ["raih-ampunan-dan-rahmat-dengan-bayar-kafarat", "Raih Ampunan & Rahmat dengan Bayar Kafarat"],
    ["tebus-sumpah-yang-pernah-kamu-ucap", "Tebus Sumpah yang Pernah Kamu Ucap"],
    ["sempurnakan-taubatmu-tunaikan-kafarat", "Sempurnakan Taubatmu, Tunaikan Kafarat"],
    ["sempurnakan-taubatmu-tunaikan-kafarat-segera", "Sempurnakan Taubatmu, Tunaikan Kafaratmu Segera"],
    ["jangan-biarkan-kafarat-sumpahmu-menggantung-hingga-hari-kiamat", "Jangan Biarkan Kafarat Sumpahmu Menggantung Hingga Hari Kiamat"],
    ["kafarat-jima-ikhtiar-taubat-sesuai-syariat", "Kafarat Jima: Ikhtiar Taubat dengan Menunaikan Kewajiban Sesuai Syariat"],
    ["jangan-abaikan-kewajiban-kafarat-jima", "Kafarat Jima: Jangan Abaikan Kewajiban atas Pelanggaran Puasa Ramadan"],
    ["perbaiki-diri-tunaikan-kafarat-jima", "Kafarat Jima: Langkah Memperbaiki Diri dengan Menunaikan Kewajiban"],
    ["jangan-menunda-kafarat-ikhtiarkan-penunaiannya", "Jangan biarkan kewajiban terus tertunda. Pahami ketentuannya dan ikhtiarkan penunaiannya."],
    ["selesaika-kafarat-sumpah-bersama-alhidayah", "Selesaikan Kafarat Sumpah Anda, Tunaikan Kewajiban kepada Allah"],
    ["tunaikan-kewajiban-tanpa-menunda-kebaikan", "Kafarat dari Rumah: Lebih Mudah Menunaikan Kewajiban, Tanpa Menunda Kebaikan"],
    ["bayar-kafarat-jima", "Tunaikan Kafarat, Sempurnakan Ikhtiar dalam Bertaubat"],
    ["jangan-biarkan-kafarat-menjadi-tanggungan", "JANGAN BIARKAN KAFARAT JIMA' TERUS MENJADI TANGGUNGAN"],
    ["tunaikan-kafarat-hari-ini", "Tunaikan Kafarat Hari Ini, Hadirkan Makanan bagi Mereka yang Membutuhkan"],
    ["tunaikan-kafarat-jima-anda", "Jangan Biarkan Kafarat Jima' Terus Menjadi Tanggungan"],
    ["bayar-kafarat-jima-raih-ampunan", "Tunaikan Kafarat, Ikhtiarkan Ampunan dan Rahmat-Nya"],
    ["kafarat-sumpah", "Pernah Melanggar Sumpah? Yuk Tunaikan Kafarat untuk Menebusnya"],
    ["kafarat-jima-ramadhan", "Pahami Ketentuan Kafarat Jima Ramadhan Sebelum Menunaikannya"],
    ["bayar-kafarat-jima-tebus-kesalahan", "Tunaikan Kafarat, Tebus Kesalahan dengan Ketaatan"],
    ["menunaikan-kewajiban-kafarat-jima", "Menunaikan Kewajiban Kafarat Jima, Persiapkan Diri Menyambut Ramadan."],
    ["tunaikan-kafarat-sumpah", "Masih Punya Tanggungan Sumpah? Segera Tunaikan Kafarat"],
    ["tunaikan-kafarat-sumpah-sesuai-syariat", "Pahami Kafarat Sumpah dan Pilihan Penunaiannya Sesuai Syariat"],
    ["tunaikan-kafarat-sumpah-bersama-alhidayah", "Tunaikan Kafarat Sumpah, Selesaikan Kewajiban Sesuai Syariat"],
    ["selesaikan-kafarat-jima", "Selesaikan Kafarat Jima' Anda, Tunaikan Kewajiban kepada Allah"],
    ["kafarat-sumpah-hapus-dosa", "Sumpah Terlanggar, Saatnya Ikhtiar Memperbaiki Diri"],
    ["alhidayah-tunaikan-kafarat-sekarang", "Jangan Hanya Menyesali Kesalahan, Tunaikan Juga Kewajiban yang Menyertainya"],
    ["tunaikan-kafarat-hadirkan-manfaat", "Tunaikan Kafarat, Hadirkan Manfaat bagi Sesama"],
    ["jangan-biarkan-kafaratmu-menggantung-hingga-hari-kiamat", "Jangan Biarkan Kafaratmu Menggantung Hingga Hari Kiamat"],
  ],
  "Fidyah": [
    ["tunaikan-utang-puasa-dengan-berbagi", "Masih Punya Hutang Puasa? Yuk, Tunaikan Fidyah untuk Fakir Miskin!"],
    ["tunaikan-fidyah-bersama-alhidayah", "Lunasi Hutang Puasamu, Bayar Fidyahmu!"],
    ["tunaikan-fidyah-untuk-yatim-dhuafa", "Masih Punya Hutang Puasa? Yuk, Tunaikan Fidyah untuk Yatim Dhuafa!"],
    ["tuntaskan-hutang-puasa-dengan-fidyah", "Jangan Tunggu Nanti, Yuk Tuntaskan Hutang Puasa dengan Fidyah!"],
    ["bayar-fidyah-puasa-yang-ditinggalkan", "Fidyah Rp60.000: Tunaikan Kewajiban Puasa, Hadirkan Makanan untuk Sesama"],
    ["fidya-puasa-sesuai-syariat", "1 Hari 3 Porsi: Hadirkan Kebaikan Bagi Sesama"],
    ["alhidayah-tunaikan-fidyah-sesuai-syariat", "Pastikan Kewajiban Fidyah Anda, Tunaikan Sesuai Syariat"],
    ["tunaikan-fidyah-salurkan-kebaikan", "Tunaikan Fidyah, Salurkan Kebaikan Melalui Pangan"],
  ],
  "Wakaf Al-Qur'an": [
    ["siapkan-hadiah-terbaik-untuk-orangtua", "Siapkan Hadiah Terbaik Untuk Bekal Akhirat"],
  ],
  "Santunan Anak Yatim": [
    ["ikhtiarkan-doa-terbaik-hadirkan-kebahagiaan-bagi-anak-yatim", "Ikhtiarkan Doa Terbaik untuk Anak, Hadirkan Kebahagiaan bagi Anak Yatim"],
  ],
  "Sedekah Subuh": [
    ["awali-pagi-dengan-sedekah", "Awali Pagi dengan Sedekah, Raih Keberkahan Sepanjang Hari"],
  ],
};

test('every campaign maps to its parent program, even from the sync default category', () => {
  for (const [induk, list] of Object.entries(CAMPAIGNS)) {
    for (const [slug, title] of list) {
      expect([slug, programInduk({ slug, title, category: 'Kemanusiaan' })]).toEqual([slug, induk as ProgramInduk]);
    }
  }
});

test('5 to 7 pillar programs, and the parent programs are those plus Kemanusiaan', () => {
  expect(homePrograms.length).toBeGreaterThanOrEqual(5);
  expect(homePrograms.length).toBeLessThanOrEqual(7);
  expect([...PROGRAM_INDUK]).toEqual([...homePrograms.map((p) => p.tag), 'Kemanusiaan'] as ProgramInduk[]);
});

test('admin choice wins, unknown campaigns stay in Kemanusiaan', () => {
  expect(programInduk({ slug: 'x', title: 'Kafarat', category: 'Fidyah' })).toBe('Fidyah');
  expect(programInduk({ slug: 'dana-siaga-bencana', title: 'Dana Siaga Bencana' })).toBe('Kemanusiaan');
  expect(dbCategory({ slug: 'x', title: 'Santunan Yatim' })).toBe('Kemanusiaan');
});

test('sync writes the right category for new and existing campaigns', async () => {
  const rows = [
    { id: '1', slug: 'bayar-kafarat', title: 'Kafarat', category: 'Kemanusiaan', wp_campaign_id: null },
    { id: '2', slug: 'pilihan-admin', title: 'Kafarat', category: 'Fidyah', wp_campaign_id: null },
  ];
  const written: Record<string, string> = {};
  const client = {
    from: () => ({
      select: () => ({ order: async () => ({ data: rows, error: null }) }),
      insert: async (r: any) => { written[r.slug] = r.category; return { error: null }; },
      update: (r: any) => ({ eq: async (_: string, id: string) => { written[id] = r.category; return { error: null }; } }),
    }),
  };
  const item = (id: number, slug: string, title: string) => ({ id, slug, title: { rendered: title }, link: `https://wp.test/${slug}`, featured_image_url: 'x' });
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async () => Response.json([
    item(1, 'bayar-kafarat', 'Kafarat'), item(2, 'pilihan-admin', 'Kafarat'),
    item(3, 'fidyah-baru', 'Fidyah Baru'), item(4, 'wakaf-baru', 'Wakaf Mushaf'),
  ])) as unknown as typeof fetch;
  try {
    const s = await syncProgramsFromWP(client as any, 'https://wp.test');
    expect(s.errors).toEqual([]);
    expect(written).toEqual({ '1': 'Kafarat', '2': 'Fidyah', 'fidyah-baru': 'Fidyah', 'wakaf-baru': 'Kemanusiaan' });
  } finally {
    globalThis.fetch = realFetch;
  }
});
