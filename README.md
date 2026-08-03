# JatayuGuard — Landing Page

Halaman pemasaran untuk JatayuGuard, perangkat IoT pemantau suhu, kelembaban,
dan intensitas cahaya ruang penyimpanan batik.

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · anime.js · GSAP ScrollTrigger · Lenis

## Menjalankan secara lokal

```bash
npm install
cp .env.example .env.local   # lalu isi nilainya, lihat bagian di bawah
npm run dev                  # http://localhost:3000
```

Perintah lain:

| Perintah         | Fungsi                                          |
| ---------------- | ----------------------------------------------- |
| `npm run dev`    | Server pengembangan                             |
| `npm run build`  | Build produksi (sekaligus typecheck)            |
| `npm start`      | Menjalankan hasil build                         |
| `npm run lint`   | ESLint                                          |
| `npm test`       | Unit test (`node --test`, tanpa dependensi baru)|

## Environment variable

Semua dijelaskan di [`.env.example`](.env.example) — salin jadi `.env.local`.
Ringkasnya:

| Variabel                 | Wajib | Keterangan                                                                 |
| ------------------------ | ----- | -------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`   | ya    | Domain asli tanpa garis miring akhir. Dipakai `og:image`, `robots`, `sitemap`. Kalau kosong, jatuh ke `localhost` dan pratinjau share jadi kosong. |
| `RESEND_API_KEY`         | ya    | Kunci [Resend](https://resend.com/api-keys) untuk formulir institusional.   |
| `KONTAK_EMAIL_TUJUAN`    | ya    | Penerima permintaan dari formulir.                                          |
| `KONTAK_EMAIL_PENGIRIM`  | ya    | Pengirim. Harus dari domain terverifikasi di Resend (`onboarding@resend.dev` untuk uji coba). |

Kalau salah satu dari tiga variabel Resend kosong, `/api/kontak` sengaja
membalas **503** dengan pesan jujur, bukan pura-pura berhasil. Nama variabel
yang kurang dicetak ke log server (nilainya tidak pernah ikut).

> **Sebelum deploy:** pastikan `NEXT_PUBLIC_SITE_URL` sudah menunjuk domain
> final. Di Vercel, variabel diatur di *Settings → Environment Variables* dan
> deployment harus dijalankan ulang agar terbaca.

## Struktur

```
src/app/            Route, layout, metadata, robots & sitemap
  api/kontak/       Satu-satunya endpoint backend (formulir institusional)
  globals.css       Design token — peran warna TERKUNCI, baca komentarnya
src/components/
  sections/         Lima section, urut tahapan membatik:
                    Nglorod → Nyanting → Nyelup → Ngeringkan → Dadi
  demo/             Batik Risk Index (signature element)
  ui/               CTA & Eyebrow
src/lib/
  content.ts        SELURUH teks halaman — ubah salinan di sini, bukan di JSX
  risiko.ts         Logika Batik Risk Index (fungsi murni, ada unit test-nya)
  site.ts           Nomor WhatsApp, harga, alamat kanonis, menu
public/aset/        Gambar — lihat public/aset/README.md untuk spesifikasinya
```

## Hal yang mudah dirusak tanpa sadar

Beberapa keputusan di kode ini terlihat sepele tapi punya alasan yang
didokumentasikan di komentar masing-masing. Baca dulu sebelum mengubah:

- **Peran warna terkunci** (`globals.css`). Prada hanya aman di latar gelap
  (6.77–7.46:1); di latar terang ia 1.78–2.01:1 dan **wajib** diganti
  `--color-prada-gelap`. Pola yang sama berlaku untuk Soga & Lumut lewat
  varian `-terang` mereka di latar gelap.
- **`prefers-reduced-motion` non-negotiable.** Lenis tidak di-init sama
  sekali, bukan sekadar dipercepat. Konten selalu dirender normal di HTML;
  yang menyembunyikannya adalah CSS yang bergantung pada class `.gerak`, dan
  class itu hanya dipasang kalau JS hidup. **Jangan pernah** menyembunyikan
  konten lewat CSS yang butuh JS untuk memunculkannya kembali.
- **`lerp` Lenis** di `MesinScroll.tsx`. Rentang aman 0.05–0.1. Nilai terlalu
  rendah membuat satu gestur roda masih meluncur ~2 detik — terbaca sebagai
  halaman yang tidak merespons, bukan sebagai "sabar".
- **`duration` Lenis tidak boleh di konstruktor** — ia membuat `lerp`
  diabaikan total. Diberikan per-pemanggilan `scrollTo` saja.
- **Menu mobil pakai `<details>`**, bukan state React, supaya tetap jalan
  tanpa JS.

## Deploy

Vercel, tanpa konfigurasi khusus. Yang perlu diperiksa sekali:

1. Empat environment variable di atas sudah terisi untuk environment Production.
2. Domain di `NEXT_PUBLIC_SITE_URL` sama persis dengan domain yang dipasang.
3. Domain pengirim sudah diverifikasi di Resend (kalau tidak lagi memakai
   `onboarding@resend.dev`).
