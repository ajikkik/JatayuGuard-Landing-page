# JatayuGuard: situs produk

Situs penjualan JatayuGuard, pemantau suhu, kelembapan, dan ultraviolet untuk lemari batik.
Lima halaman: Beranda, Produk, Institusi, Pre-order, Panduan.

Next.js 16 (App Router) · React 19 · Tailwind CSS 4. Tanpa pustaka animasi: gerak memakai CSS native.

## Menjalankan

```bash
npm install
cp .env.example .env.local   # isi nilainya, lihat di bawah
npm run dev                  # http://localhost:3000
```

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi (sekaligus typecheck) |
| `npm start` | Menjalankan hasil build |
| `npm run lint` | ESLint |
| `npm test` | Unit test (`node --test`): rumus Batik Risk Index & endpoint kontak |

## Yang paling sering diubah

| Ingin mengubah | Buka |
|---|---|
| Kalimat apa pun di situs | `src/lib/konten.ts` |
| Harga, uang muka, nomor WhatsApp, email | `src/lib/site.ts` |
| **Tautan Google Form pre-order** | `GFORM_PREORDER` di `src/lib/site.ts`. Selama kosong, `/pre-order` menampilkan tombol WhatsApp |
| Tautan dashboard pelanggan di navbar | `URL_DASHBOARD` di `src/lib/site.ts`. Kosong = tidak tampil |
| Isi panduan | `BAB_PANDUAN` di `src/lib/konten.ts` (salinan web Buku Panduan). PDF unduhan: `public/panduan/buku-panduan-jatayuguard.pdf` |
| Warna & tipografi | token di `src/app/globals.css` |
| Foto | `src/gambar/` (WebP, diimpor statis) |

Setiap angka di `konten.ts` punya ID fakta (komentar `// F02`, `// L02`, ...) yang merujuk ke artikel FIKSI 2026 lewat `docs/rombak/KONTEN.md`. Ubah angka hanya bila artikelnya berubah.

## Environment variable

| Variabel | Wajib | Keterangan |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | ya | Domain asli tanpa garis miring akhir. Dipakai `og:image`, `robots`, `sitemap`, JSON-LD |
| `RESEND_API_KEY` | ya | Kunci [Resend](https://resend.com/api-keys) untuk formulir penawaran `/institusi` |
| `KONTAK_EMAIL_TUJUAN` | ya | Penerima permintaan penawaran |
| `KONTAK_EMAIL_PENGIRIM` | ya | Pengirim, dari domain terverifikasi di Resend (`onboarding@resend.dev` untuk uji coba) |

Kalau salah satu variabel Resend kosong, `/api/kontak` membalas **503** dengan pesan jujur dan mencetak nama variabel yang kurang ke log server.

## Struktur

```
src/app/            5 halaman, API kontak, metadata, robots, sitemap, gambar OG
src/components/     Navbar, Footer, Tombol, DemoRisiko, formulir, kartu harga, rak lemari
src/lib/            konten.ts (naskah), site.ts (konfigurasi), risiko.ts (rumus BRI + test)
src/gambar/         foto produk & uji lapangan
docs/rombak/        PRD, arsitektur, desain, lembar fakta, prompt eksekusi
```

## Yang mudah rusak tanpa sadar

- **Rumus BRI** (`src/lib/risiko.ts`) harus sama dengan Persamaan (1)-(4) artikel. `npm test` memuat tujuh bacaan asli dari artikel; kalau satu gagal, situs menampilkan angka yang berbeda dari yang dibaca juri.
- **Mode gelap** mengikuti sistem. Tambah warna hanya lewat token di `globals.css` (terang DAN gelap), cek kontrasnya.
- **Konten tidak boleh bergantung pada JS untuk muncul.** Animasi muncul-saat-scroll hanya aktif bila browser mendukung `animation-timeline` dan pengguna tidak meminta gerak dikurangi.
- **Menu mobil & tanya jawab memakai `<details>`**, jadi tetap jalan tanpa JS.
- **Satu label per niat CTA** (`CTA` di `site.ts`). Jangan menulis label tombol baru di komponen.
