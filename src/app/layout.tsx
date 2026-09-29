import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { META } from "@/lib/konten";
import { ALAMAT_SITUS } from "@/lib/site";
import "./globals.css";

/* Plus Jakarta Sans: huruf rancangan Tokotype, buatan Indonesia. Satu keluarga
   untuk judul dan isi. */
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* Mono HANYA untuk angka bacaan sensor & nomor sertifikat (DESIGN §3). */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/* og:image wajib URL absolut; metadataBase diambil dari NEXT_PUBLIC_SITE_URL
   lewat ALAMAT_SITUS supaya robots & sitemap memakai alamat yang sama. */
export const metadata: Metadata = {
  metadataBase: new URL(ALAMAT_SITUS),
  title: META.beranda.title,
  description: META.beranda.description,
  openGraph: {
    locale: "id_ID",
    type: "website",
    siteName: "JatayuGuard",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f3ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1218" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${plexMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#konten"
          className="sr-only z-50 rounded-tombol bg-nila px-4 py-2.5 font-semibold text-di-atas-nila focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          Lompat ke konten utama
        </a>
        <Navbar />
        <main id="konten" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
