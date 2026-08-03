import type { NextConfig } from "next";

/**
 * Header keamanan.
 *
 * Sengaja TANPA Content-Security-Policy penuh. CSP yang benar untuk Next.js
 * butuh nonce per-permintaan lewat middleware, dan halaman ini memakai dua
 * skrip inline (pemasang class `gerak`/`tirai` di layout dan penutup menu
 * mobil di Navbar) yang keduanya akan diblokir CSP naif. CSP setengah jadi
 * yang terpaksa mengizinkan 'unsafe-inline' tidak memberi perlindungan
 * berarti tapi memberi rasa aman palsu — lebih jujur dikerjakan tersendiri
 * saat memang dibutuhkan.
 *
 * Lima header di bawah bisa dipasang tanpa risiko merusak halaman.
 */
const headerKeamanan = [
  /* Paksa HTTPS untuk kunjungan berikutnya. Aman karena situs ini memang
     hanya dilayani lewat HTTPS di produksi (Vercel). */
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  /* Jangan menebak tipe berkas dari isinya — mencegah aset diperlakukan
     sebagai skrip. */
  { key: "X-Content-Type-Options", value: "nosniff" },
  /* Tidak ada yang boleh membingkai situs ini (clickjacking). */
  { key: "X-Frame-Options", value: "DENY" },
  /* Kirim domain saja ke situs lain, bukan URL lengkap. */
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  /* Halaman ini tidak butuh satu pun dari ketiganya. */
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  /* Tanpa ini setiap respons membocorkan "X-Powered-By: Next.js" — informasi
     gratis bagi siapa pun yang memindai versi framework yang rentan. */
  poweredByHeader: false,

  async headers() {
    return [
      {
        /* Termasuk /api/kontak: nosniff & Referrer-Policy tetap relevan di sana. */
        source: "/:path*",
        headers: headerKeamanan,
      },
    ];
  },
};

export default nextConfig;
