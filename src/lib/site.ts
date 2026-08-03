/**
 * Konfigurasi global situs JatayuGuard.
 *
 * Format WHATSAPP_NUMBER: kode negara tanpa "+", tanpa spasi, tanpa tanda
 * hubung. wa.me menolak format lain secara diam-diam (link terbuka tapi
 * kontaknya tidak ditemukan), jadi jangan disalin mentah dari kartu nama.
 * +62 851-2452-2987 → 6285124522987
 */
export const WHATSAPP_NUMBER = "6285124522987";

/** Ditampilkan apa adanya ke pembaca; WHATSAPP_NUMBER yang dipakai mesin. */
export const WHATSAPP_TAMPIL = "+62 851-2452-2987";

/**
 * Alamat kanonis situs, dipakai metadataBase, robots.txt, dan sitemap.
 *
 * Pakai `||`, BUKAN `??`. Variabel yang ada di .env tapi belum diisi bernilai
 * string kosong, bukan undefined — `??` akan meloloskannya dan new URL("")
 * melempar "Invalid URL" yang menjatuhkan seluruh halaman.
 *
 * Garis miring di ujung dibuang supaya penggabungan URL tidak pernah
 * menghasilkan "//" di tengah.
 */
export const ALAMAT_SITUS = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
).replace(/\/+$/, "");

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
    /* Khusus navbar ponsel. Di 360px, logo + "Request Demo" + tombol menu
       menuntut 364px sementara yang tersedia 320px; flexbox lalu meremas
       tombol dan padding kirinya tergerus sehingga teks tampak melenceng.
       Label pendek memulihkan ~62px, cukup untuk semua ukuran ponsel.
       Nama aksesibilitasnya tetap "Request Demo" lewat aria-label. */
    labelPendek: "Demo",
    href: waLink(
      "Halo, saya ingin diskusi kerja sama institusional / request demo JatayuGuard untuk museum atau penyelenggara pameran.",
    ),
  },
} as const;

/**
 * Jalur kontak yang ditampilkan di footer.
 *
 * Pengadaan museum & lembaga pemerintah menilai kelayakan vendor sebelum
 * menghubungi: tanpa alamat dan penanggung jawab yang terbaca, formulir
 * secanggih apa pun tidak akan diisi. Ini bukan hiasan footer.
 */
export const KONTAK = {
  email: "jatayuguard.id@gmail.com",
  lokasi: "Yogyakarta, Indonesia",
  whatsapp: {
    label: WHATSAPP_TAMPIL,
    href: waLink("Halo JatayuGuard, saya ingin bertanya."),
  },
} as const;

export const NAV = [
  { id: "nyanting", label: "Masalah" },
  { id: "nyelup", label: "Solusi" },
  { id: "ngeringkan", label: "Validasi" },
  { id: "dadi", label: "Pesan" },
] as const;
