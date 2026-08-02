/**
 * Konfigurasi global situs JatayuGuard.
 *
 * Format WHATSAPP_NUMBER: kode negara tanpa "+", tanpa spasi, tanpa tanda
 * hubung. wa.me menolak format lain secara diam-diam (link terbuka tapi
 * kontaknya tidak ditemukan), jadi jangan disalin mentah dari kartu nama.
 * +62 851-2452-2987 → 6285124522987
 */
export const WHATSAPP_NUMBER = "6285124522987";

export const HARGA_B2C = 380_000;
export const HARGA_B2B = 3_500_000;

/** Ambang acuan pengujian tekstil (proposal §1): RH 65%, suhu 20°C. */
export const AMBANG = {
  rhIdeal: 65,
  suhuIdeal: 20,
} as const;

function waLink(pesan: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(pesan)}`;
}

/** Pesan pre-filled berbeda per segmen — B2C impulsif, institusional formal. */
export const CTA = {
  beli: {
    label: "Beli Sekarang",
    href: waLink(
      "Halo, saya tertarik membeli JatayuGuard (Rp380.000/unit). Boleh minta info pemesanannya?",
    ),
  },
  institusi: {
    label: "Request Demo",
    href: waLink(
      "Halo, saya ingin diskusi kerja sama institusional / request demo JatayuGuard untuk museum atau penyelenggara pameran.",
    ),
  },
} as const;

export const NAV = [
  { id: "nyanting", label: "Masalah" },
  { id: "nyelup", label: "Solusi" },
  { id: "ngeringkan", label: "Validasi" },
  { id: "dadi", label: "Pesan" },
] as const;
