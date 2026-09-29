/**
 * Konfigurasi global: kontak, harga, tautan, navigasi, CTA.
 * Harga & isi penawaran mengikuti artikel FIKSI 2026 (docs/rombak/KONTEN.md §1, H01-H04).
 *
 * Format WHATSAPP_NUMBER: kode negara tanpa "+", tanpa spasi, tanpa tanda
 * hubung. wa.me menolak format lain secara diam-diam.
 */
export const WHATSAPP_NUMBER = "6285124522987";
export const WHATSAPP_TAMPIL = "+62 851-2452-2987";
export const EMAIL = "jatayuguard.id@gmail.com";

/**
 * Alamat kanonis situs (metadataBase, robots, sitemap, JSON-LD).
 * `||` bukan `??`: variabel .env yang kosong bernilai "" dan new URL("") melempar.
 */
export const ALAMAT_SITUS = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
).replace(/\/+$/, "");

export const HARGA = {
  satuan: 350_000,
  paket: 3_200_000,
  paketIsi: 10,
  dp: 150_000,
} as const;

/** "Rp350.000". Intl menjaga titik ribuan tanpa string manual. */
export function rupiah(n: number) {
  return `Rp${new Intl.NumberFormat("id-ID").format(n)}`;
}

/**
 * URL Google Form pre-order, bentuk ".../viewform". Kosong = halaman /pre-order
 * memakai jalur WhatsApp saja (docs/rombak/PRD.md R04).
 */
export const GFORM_PREORDER =
  "https://docs.google.com/forms/d/e/1FAIpQLSfxaR2O-jksHbqqInMpQ1HFuRWB5DCIpiKB_FXcTuRWKR41FQ/viewform";

/** Dashboard pelanggan (Buku Panduan bab 2). Kosong = tautan di navbar disembunyikan. */
export const URL_DASHBOARD = "https://jatayuguard.vercel.app";

/** Buku panduan versi PDF di public/panduan/. */
export const PANDUAN_PDF = "/panduan/buku-panduan-jatayuguard.pdf";

export function waLink(pesan: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(pesan)}`;
}

/** Satu label per niat, dipakai sama persis di seluruh situs (KONTEN.md §3). */
export const CTA = {
  preorder: { label: "Pre-order sekarang", href: "/pre-order" },
  penawaran: { label: "Minta penawaran", href: "/institusi#penawaran" },
  whatsapp: {
    label: "Chat WhatsApp",
    href: waLink("Halo JatayuGuard, saya ingin bertanya tentang alat pemantau lemari batik."),
  },
  panduan: { label: "Baca panduan", href: "/panduan" },
} as const;

export const WA_PREORDER = waLink(
  `Halo JatayuGuard, saya ingin ikut pre-order (uang muka ${rupiah(HARGA.dp)} per unit). Jumlah unit: `,
);

/** Langkah ketiga pre-order: bukti transfer dikirim lewat WhatsApp. */
export const WA_BUKTI = waLink("Halo JatayuGuard, saya mengirim bukti transfer uang muka pre-order atas nama: ");

export const NAV = [
  { href: "/produk", label: "Produk" },
  { href: "/institusi", label: "Institusi" },
  { href: "/panduan", label: "Panduan" },
] as const;
