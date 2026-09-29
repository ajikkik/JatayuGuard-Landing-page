# ARSITEKTUR: Struktur Kode Situs JatayuGuard v2

Stack tetap: Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript · `@phosphor-icons/react`.
Sebelum menulis kode Next.js, baca panduan di `node_modules/next/dist/docs/01-app/01-getting-started/` (03 layouts-and-pages, 04 linking, 05 server-and-client, 12 images, 13 fonts, 14 metadata) dan `02-guides/json-ld.md`.

---

## 1. Peta berkas target

```
src/
  app/
    layout.tsx              font, metadata dasar, skip link, Navbar, Footer
    page.tsx                Beranda: susunan blok dari components/beranda
    produk/page.tsx
    institusi/page.tsx
    pre-order/page.tsx
    panduan/page.tsx
    api/kontak/route.ts     TETAP (plus route.test.ts)
    robots.ts               TETAP
    sitemap.ts              + 4 rute baru
    opengraph-image.png     diganti dari foto produk asli (+ .alt.txt)
    twitter-image.png       idem
    globals.css             DITULIS ULANG: token semantik terang/gelap
    icon*, favicon, apple-icon  TETAP
  components/
    Navbar.tsx              ditulis ulang (menu mobil tetap <details>)
    Footer.tsx              ditulis ulang
    Logo.tsx                lambang + wordmark (Navbar & Footer)
    Tombol.tsx              pengganti ui/Cta.tsx: varian primer/sekunder/terbalik
    StatusPil.tsx           ikon + kata status (demo, rak, produk)
    DemoRisiko.tsx          "use client", demo BRI (pengganti demo/*)
    FormulirPenawaran.tsx   FormulirInstitusi.tsx yang di-restyle & diganti nama
    FormulirPreorder.tsx    server component: iframe Google Form atau cadangan WA
    RakLemari.tsx           data 3 lemari museum (dipakai Beranda & Institusi)
    KartuHarga.tsx          dua kartu harga (Beranda, Institusi, Pre-order)
    TanyaJawab.tsx          akordeon <details> (Beranda & Pre-order)
  (blok Beranda yang hanya dipakai sekali tinggal sebagai fungsi di app/page.tsx)
  lib/
    konten.ts               SELURUH naskah (pengganti content.ts)
    site.ts                 kontak, harga, URL (GFORM_PREORDER, URL_DASHBOARD), NAV, CTA
    risiko.ts               rumus BRI artikel (ditulis ulang)
    risiko.test.ts          ditulis ulang, kasus dari artikel
  gambar/                   foto hasil optimasi, diimpor statis (width/height/blur otomatis)
public/
  (aset lama dihapus kecuali yang dipakai)
docs/rombak/                dokumen ini
```

Blok yang cuma dipakai satu halaman boleh tinggal di file halamannya. Pisahkan ke `components/` hanya jika dipakai ≥ 2 halaman atau berisi state klien.

## 2. Hapus (disetujui lewat "continue")

| Berkas / paket | Alasan |
|---|---|
| `components/sections/*` (Nglorod, Nyanting, Nyelup, Ngeringkan, Dadi) | Diganti blok beranda baru |
| `components/RitualGunungan.tsx`, `Gunungan.tsx`, `MesinScroll.tsx`, `Ungkap.tsx` | Animasi lama berbasis anime.js / Lenis |
| `components/demo/*` | Diganti `DemoRisiko.tsx` |
| `components/ui/Eyebrow.tsx`, `components/ui/Cta.tsx` | Diganti `Tombol.tsx`; eyebrow dibatasi (DESIGN §6) |
| `lib/content.ts`, `lib/gerak.ts`, `lib/lenis.ts`, `lib/useHematGerak.ts`, `lib/aset.ts` | Diganti `konten.ts`, CSS native, impor statis |
| `design-system/MASTER.md`, `EVALUASI-DESAIN.md` | Diganti `docs/rombak/*` |
| `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | Bawaan create-next-app, tidak dipakai |
| `public/aset/batik-kain.jpg`, `purwarupa-gunungan.jpg`, `gunungan.webp`, `README.md` | Aset lama (purwarupa lama ber-LDR, vektor parang) |
| npm: `animejs`, `gsap`, `lenis` | Gerak cukup CSS native |

JANGAN hapus: `public/aset/IMG_0535.JPG` dan `ChatGPT Image ...png` (berkas pribadi pemilik, tidak dilacak git; biarkan di tempat). `logo-jatayuguard.png` pindah ke `src/gambar/`.

## 3. Aset gambar

Sumber: `docx` artikel (sudah diekstrak ke scratchpad) + `public/aset/IMG_0535.JPG`. Proses dengan Python PIL: potong, ubah ukuran, simpan WebP kualitas 80, lalu impor statis dari `src/gambar/`.

| Berkas target | Sumber | Ukuran tampil | Dipakai di |
|---|---|---|---|
| `lemari-barat.webp` | image4.jpg (alat terpasang di lemari) | hero, ≤ 1400 px | Beranda hero, OG |
| `pemasangan.webp` | image5.jpg (proses pemasangan) | 1280 px | Institusi |
| `perakitan.webp` | image6.jpg (solder PCB) | 1200 px | Beranda perangkat / Produk |
| `unit-meja.webp` | IMG_0535.JPG dipotong rapat ke unit | 1200 px | Beranda perangkat, Pre-order |
| `unit-samping.webp` | image1.jpeg | 599 px | cadangan |
| `dashboard.webp` | image2.png | 550 px (resolusi rendah: tampil kecil saja) | Produk |
| `telegram.webp` | image7.png | 380 px | Produk, Cara kerja |
| `rekaman-rh.webp` | image8.png (grafik 1 jam) | 929 px | Institusi |
| `logo.png` | public/aset/logo-jatayuguard.png | 360 px | Navbar, Footer |

Semua `alt` deskriptif dalam bahasa Indonesia. Foto yang memuat orang (image5) dipakai apa adanya tanpa nama.

## 4. Data & logika

### `lib/risiko.ts`
```ts
export type Ambang = { suhu: number; rh: number; uv: number };
export const AMBANG_BAWAAN: Ambang = { suhu: 30, rh: 70, uv: 2 };
export type Status = "aman" | "waspada" | "bahaya";
export function skorSuhu(t: number, tMax: number): 0 | 15 | 30
export function skorRh(h: number, hMax: number): 0 | 18 | 35
export function skorUv(u: number, uMax: number): 0 | 18 | 35
export function hitungBri(bacaan: { suhu: number; rh: number; uv: number }, ambang?: Ambang)
  : { nilai: number; status: Status; skor: { suhu; rh; uv }; dominan: "suhu" | "rh" | "uv" | null }
export function statusDari(nilai: number): Status   // 0-34 aman, 35-69 waspada, ≥70 bahaya
```
Fungsi murni, tanpa impor React. Aturan batas persis `KONTEN.md` B02-B04 (perhatikan `>` vs `≥`).

### `lib/risiko.test.ts` (node --test, tanpa dependensi baru)
Kasus WAJIB (semua dari artikel):
| Bacaan | Ambang | BRI | Status |
|---|---|---|---|
| 29,9 / 74,8 / UV 0 | 30 / 70 / 2 | 50 | waspada |
| 30,4 / 58,5 / 0,46 | 30 / 70 / 2 | 30 | aman |
| 30,3 / 62,2 / 0 | 30 / 60 / 2 | 65 | waspada |
| 30,6 / 69,1 / 0 | 30 / 70 / 2 | 48 | waspada |
| 30,1 / 75,4 (terkoreksi) | 30 / 70 / 2 | 65 | waspada |
| 30,6 / 56,1 (terkoreksi) | 30 / 70 / 2 | 30 | aman |
| 30,5 / 61,8 (terkoreksi) | 30 / 60 / 2 | 65 | waspada |
Plus kasus batas: T = 28 → 0, T = 28,01 → 15, T = 30 → 15; H = 65 → 0, H = 70 → 18; U = 1 → 18, U = 2 → 35, U = 0,99 → 0; nilai 34 → aman, 35 → waspada, 69 → waspada, 70 → bahaya; maksimum 100 → bahaya.

### `lib/site.ts`
Tetap memuat nomor WA, email, `ALAMAT_SITUS`. Tambah/ubah:
```ts
export const HARGA = { satuan: 350_000, paket: 3_200_000, paketIsi: 10, dp: 150_000 } as const;
export const GFORM_PREORDER = "";   // Q1
export const URL_DASHBOARD = "";    // Q7
export const NAV = [ {href:"/produk",label:"Produk"}, {href:"/institusi",label:"Institusi"}, {href:"/panduan",label:"Panduan"} ];
export const CTA = { preorder, penawaran, whatsapp, panduan };  // label dari KONTEN §3
```
Format rupiah lewat `Intl.NumberFormat("id-ID")`, bukan string manual.

### `lib/konten.ts`
Naskah per halaman sebagai objek `as const`. Komponen tidak menulis kalimat sendiri.

## 5. Klien vs server

| Komponen | Jenis | Alasan |
|---|---|---|
| `DemoRisiko` | client | state slider |
| `FormulirPenawaran` | client | submit fetch + status |
| Skrip tutup menu mobil (sudah ada di Navbar lama) | inline kecil | menutup `<details>` saat tautan diklik |
| Semua lainnya | server | statis |

Gerak masuk (reveal) memakai CSS `animation-timeline: view()` di dalam `@supports` + `@media (prefers-reduced-motion: no-preference)`. Tanpa dukungan browser, konten langsung tampil. Tidak ada IntersectionObserver, tidak ada skrip `gerak` di `<html>`.

## 6. Konfigurasi

- `next.config.ts`: header keamanan tetap. Tidak perlu `images.remotePatterns` (semua gambar lokal).
- `layout.tsx`: hapus skrip inline `gerak`/`tirai` dan `suppressHydrationWarning` (tidak lagi dibutuhkan setelah skrip itu hilang). `themeColor` dua nilai (terang & gelap) lewat `viewport.themeColor` dengan `media`.
- `package.json`: `npm uninstall animejs gsap lenis`. Tidak ada paket baru.
- `.env.example`: tetap.

## 7. Verifikasi

| Perintah | Harus |
|---|---|
| `npm test` | lulus semua (risiko + kontak) |
| `npm run lint` | 0 error |
| `npm run build` | sukses, 5 halaman statis + 1 route dinamis |
| grep teks lama | 0 hasil untuk: `380.000`, `3.500.000`, `DHT22`, `LDR`, `4,49`, `Fraunces`, `kelembaban`, `animejs`, `lenis`, `gsap` di `src/` |
| grep tanda pisah | 0 hasil `—` dan `–` di `src/` (kecuali komentar kode yang tidak tayang, lebih baik tetap 0) |
| Playwright | tangkapan layar 5 halaman di 390 & 1440 px, terang & gelap; demo preset berubah nilai; tanpa error konsol |
