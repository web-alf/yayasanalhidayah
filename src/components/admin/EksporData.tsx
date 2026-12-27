import * as React from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { buatEkspor, type HasilEkspor } from '@/lib/ekspor/unduh';
import { Icon } from './icon';

export default function EksporData() {
  const [status, setStatus] = React.useState<string | null>(null);
  const [hasil, setHasil] = React.useState<HasilEkspor | null>(null);

  async function mulai() {
    setHasil(null);
    setStatus('Menyiapkan…');
    try {
      const h = await buatEkspor((url, init) => fetch(url, init), setStatus);
      const href = URL.createObjectURL(h.blob);
      const a = document.createElement('a');
      a.href = href;
      a.download = `alhidayah-ekspor-${new Date().toISOString().slice(0, 10)}.zip`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(href), 60_000);
      setHasil(h);
      if (h.gagal.length) toast.warning(`Selesai, tetapi ${h.gagal.length} berkas gagal diambil`);
      else toast.success('Ekspor selesai');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Ekspor gagal');
    } finally {
      setStatus(null);
    }
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader><CardTitle>Ekspor semua data website</CardTitle></CardHeader>
      <CardContent className="space-y-4 text-sm">
        <p>
          Mengunduh satu ZIP berisi semua tabel, akun admin (tanpa password), serta gambar dan dokumen di Storage.
          Panduan memindahkannya ada di BACA-DULU.txt di dalam ZIP.
        </p>
        <p className="text-muted-foreground">
          Data donasi dan donatur tidak termasuk karena tersimpan di WordPress.
        </p>
        <p className="rounded-md border border-amber-500/40 bg-amber-500/10 p-3">
          <strong>Rahasia.</strong> ZIP ini memuat data pribadi. Jangan kirim ke grup atau folder bersama, dan hapus setelah dipakai.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={mulai} disabled={status !== null}>
            <Icon name={status ? 'loader-circle' : 'download'} className={status ? 'animate-spin' : ''} />
            {status ? 'Sedang mengekspor' : 'Unduh semua data'}
          </Button>
          <span role="status" className="text-muted-foreground">{status && `${status} Jangan tutup halaman ini.`}</span>
        </div>
        {hasil && (
          <div className="space-y-1">
            <p>
              {hasil.baris.toLocaleString('id-ID')} baris data dan {hasil.berkas.toLocaleString('id-ID')} berkas,{' '}
              {(hasil.blob.size / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} MB.
            </p>
            {hasil.gagal.length > 0 && (
              <p className="break-all text-destructive">Gagal diambil: {hasil.gagal.join(', ')}</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
