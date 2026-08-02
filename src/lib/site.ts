/**
 * Konfigurasi global situs JatayuGuard.
 *
 * PENTING — sebelum deploy:
 * Isi WHATSAPP_NUMBER dengan nomor asli. Nomor di bawah adalah PLACEHOLDER
 * dan sengaja tidak diisi dengan nomor sungguhan (brief §6.1).
 * Format: kode negara tanpa "+" dan tanpa spasi. Contoh: 6281234567890
 */
export const WHATSAPP_NUMBER = "6280000000000";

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
