// Small shared formatters for public pages.

const rupiah0 = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

/** "Rp 44.464.144". null/undefined → null. */
export function formatRupiah(n: number | null | undefined): string | null {
  if (n == null || !Number.isFinite(n)) return null;
  return rupiah0.format(n);
}

const tanggalWib = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Jakarta',
});

/** "11 Desember 2026" (WIB). Missing or invalid → null. */
export function formatTanggal(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : tanggalWib.format(d);
}
