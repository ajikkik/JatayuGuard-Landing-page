import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

/* Display — hanya headline. Variable font, opsz dinaikkan di globals.css
   untuk kesan "terukir canting". */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/* Satu keluarga dengan body → sistem tipografi kohesif. Untuk angka & data. */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/* og:image WAJIB berupa URL absolut — Facebook, WhatsApp, dan LinkedIn tidak
   mengikuti path relatif. Tanpa metadataBase, Next.js jatuh ke localhost dan
   pratinjau share akan kosong di produksi.
   SEBELUM DEPLOY: isi NEXT_PUBLIC_SITE_URL dengan domain asli. */
/* Pakai `||`, BUKAN `??`. Variabel yang ada di .env tapi belum diisi bernilai
   string kosong, bukan undefined — `??` akan meloloskannya dan new URL("")
   melempar "Invalid URL" yang menjatuhkan seluruh halaman. */
const ALAMAT_SITUS =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(ALAMAT_SITUS),
  title: "JatayuGuard Pemantau Kondisi Penyimpanan Batik",
  description:
    "Perangkat IoT pemantau suhu, kelembaban, dan cahaya yang dirancang khusus untuk karakteristik kerusakan batik. Batik Risk Index menerjemahkan kondisi ruang penyimpanan jadi status risiko yang langsung terbaca.",
  keywords: [
    "pemantau batik",
    "konservasi tekstil",
    "IoT batik",
    "Batik Risk Index",
    "museum batik",
    "kelembaban penyimpanan batik",
  ],
  openGraph: {
    title: "JatayuGuard Garda Terdepan Pelindung Budaya",
    description:
      "Pantau suhu, kelembaban, dan cahaya ruang penyimpanan batik Anda. Notifikasi otomatis sebelum kerusakan terjadi.",
    locale: "id_ID",
    type: "website",
    siteName: "JatayuGuard",
  },
  /* Gambar & alt-nya disuntikkan otomatis dari opengraph-image.png /
     twitter-image.png di folder ini. Yang tidak otomatis hanya tipe kartu. */
  twitter: {
    card: "summary_large_image",
    title: "JatayuGuard Garda Terdepan Pelindung Budaya",
    description:
      "Pantau suhu, kelembaban, dan cahaya ruang penyimpanan batik Anda. Notifikasi otomatis sebelum kerusakan terjadi.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  /* Zoom TIDAK dinonaktifkan — maximumScale & userScalable sengaja default. */
  themeColor: "#1C1410",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
      /* Class di <html> sengaja diubah sebelum React hidrasi:
         - "gerak" dipasang skrip inline di bawah (sebelum paint pertama)
         - "lenis" dipasang Lenis saat mesin scroll dinyalakan
         Tanpa ini React melaporkan hydration mismatch pada atribut className.
         Cakupannya hanya atribut elemen <html> ini, tidak menyembunyikan
         ketidakcocokan pada konten di dalamnya. */
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        {/* Dijalankan sebelum paint pertama.

            "gerak" — animasi scroll boleh menyembunyikan state awalnya.
            "tirai" — tirai gunungan menutup layar saat halaman dimuat.

            Keduanya hanya dipasang kalau JS hidup DAN reduced motion tidak
            diminta, jadi konten tidak pernah hilang tanpa JS.

            Timer 5 detik melepas "tirai" secara paksa. Ini jaring pengaman
            terakhir: kalau bundle React atau anime.js gagal dimuat, timeline
            tidak pernah jalan dan tirai akan menutupi halaman selamanya.
            Skrip ini polos dan tidak bergantung pada keduanya, jadi tetap
            berjalan meski semuanya gagal. Kalau timeline normal, tirai sudah
            punya opacity inline dari anime.js dan pelepasan class ini tidak
            berpengaruh apa-apa. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.classList.add("gerak","tirai");setTimeout(function(){d.classList.remove("tirai")},5000)}}catch(e){}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
