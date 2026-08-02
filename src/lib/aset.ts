import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Deteksi aset yang sudah tersedia di public/aset.
 *
 * Server-only — dipanggil dari server component, hasilnya diteruskan sebagai
 * prop. Tujuannya supaya halaman tidak pernah menampilkan gambar rusak: selama
 * file belum dikirim, komponen memakai pengganti (SVG / wordmark teks), dan
 * begitu file ditaruh ia langsung terpakai tanpa perlu ubah kode.
 *
 * Lihat public/aset/README.md untuk nama file & spesifikasinya.
 */

const DIR = path.join(process.cwd(), "public", "aset");

/** Cari file dengan beberapa kemungkinan ekstensi, kembalikan URL publiknya. */
function cari(nama: string, ekstensi: readonly string[]): string | null {
  for (const ext of ekstensi) {
    const berkas = `${nama}.${ext}`;
    if (existsSync(path.join(DIR, berkas))) return `/aset/${berkas}`;
  }
  return null;
}

const GAMBAR = ["jpg", "jpeg", "png", "webp", "avif"] as const;
const VEKTOR = ["svg", "png", "webp"] as const;

export type Aset = {
  batik: string | null;
  gunungan: string | null;
  logo: string | null;
  purwarupa: string | null;
  purwarupaTerpasang: string | null;
  dashboard: string | null;
};

export function bacaAset(): Aset {
  return {
    batik: cari("batik-kain", GAMBAR),
    /* WebP/AVIF didahulukan karena gunungan tampil paling awal di hero dan
       ikut menentukan LCP. PNG asli tetap diterima sebagai cadangan. */
    gunungan: cari("gunungan", ["webp", "avif", "svg", "png"]),
    logo: cari("logo-jatayuguard", VEKTOR),
    purwarupa: cari("purwarupa-gunungan", GAMBAR),
    purwarupaTerpasang: cari("purwarupa-terpasang", GAMBAR),
    dashboard: cari("dashboard-monitoring", GAMBAR),
  };
}
