# PROMPT EKSEKUSI (untuk Claude Code)

Tempel blok di bawah ke sesi Claude Code di root repo `JatayuguardLandingPage`.

```
## Objective
Rombak total situs JatayuGuard menjadi situs produk multi-halaman (Beranda, Produk, Institusi, Pre-order, Panduan) yang menjual perangkat, menerima pre-order lewat Google Form, dan memakai data yang sama persis dengan artikel FIKSI 2026 revisi 4. Situs ini akan dibaca pembeli museum/UMKM DAN juri, jadi setiap angka harus bisa ditelusuri ke artikel.

## Context (carry forward)
- Repo: Next.js 16.2 App Router, React 19, Tailwind 4, TypeScript. Next 16 punya perubahan API: baca panduan terkait di node_modules/next/dist/docs/ sebelum menulis kode (AGENTS.md).
- Sumber kebenaran, baca SEMUA sebelum mulai:
  - docs/rombak/PRD.md: tujuan, IA, kebutuhan R01-R12, pertanyaan terbuka + default
  - docs/rombak/KONTEN.md: lembar fakta ber-ID, klaim terlarang, naskah per halaman, label CTA
  - docs/rombak/ARSITEKTUR.md: peta berkas, daftar hapus, aset, API risiko.ts, kasus uji
  - docs/rombak/DESIGN.md: token warna/tipografi, gerak, tata letak per blok, komponen
- Situs lama: satu halaman bertema tahapan membatik, data usang (DHT22/LDR, Rp380.000, rumus BRI linear). Yang dipertahankan: /api/kontak + test-nya, header keamanan next.config.ts, robots/sitemap berbasis ALAMAT_SITUS, ikon app, pola menu mobil <details>, disiplin aksesibilitas.
- Foto artikel sudah diekstrak di scratchpad sesi: artikel/x/word/media/image1-16. Foto produk asli: public/aset/IMG_0535.JPG (8 MB, tidak dilacak git).
- Pemilik menyetujui daftar hapus di ARSITEKTUR §2 dan pencopotan animejs, gsap, lenis.

## Target State
- 5 halaman + /api/kontak tayang sesuai PRD §5 dan naskah KONTEN §4.
- lib/risiko.ts memakai rumus bertingkat artikel; risiko.test.ts memuat SEMUA kasus di ARSITEKTUR §4 dan lulus.
- Token terang/gelap DESIGN §2 di globals.css; Plus Jakarta Sans + IBM Plex Mono; tanpa pustaka animasi.
- Foto asli teroptimasi (WebP) di src/gambar/, diimpor statis.
- npm test, npm run lint, npm run build hijau.

## Scope
- Kerja hanya di: src/, public/, docs/rombak/, package.json + package-lock.json (lewat npm uninstall saja), README.md, berkas yang terdaftar di ARSITEKTUR §2 (hapus).
- Buat branch `rombak/v2` dari main sebelum mengubah apa pun.
- JANGAN sentuh: .env*, next.config.ts (kecuali perlu), eslint/postcss/tsconfig, public/aset/IMG_0535.JPG, public/aset/ChatGPT Image*.png, src/app/icon*/favicon/apple-icon.

## Constraints
- Angka tayang WAJIB punya ID di KONTEN §1. Klaim di KONTEN §2 dilarang.
- Naskah diambil dari KONTEN §4 apa adanya. Kalau perlu teks baru (alt, label aria, pesan galat), tulis dengan aturan KONTEN §3: aktif, spesifik, "Anda", tanpa tanda pisah panjang, tanpa "bukan X melainkan Y", tanpa kata pengisi.
- Jangan mengarang langkah teknis panduan (Wi-Fi, Telegram, dsb.). Bab tanpa sumber = "Segera tersedia".
- Tanpa dependensi baru. Gerak = CSS native (DESIGN §5).
- Server component bawaan; "use client" hanya DemoRisiko dan FormulirPenawaran.
- Hanya buat berkas di ARSITEKTUR §1. Tidak ada abstraksi, konfigurasi, atau fitur di luar dokumen.
- Nilai yang belum diketahui (GFORM_PREORDER, URL_DASHBOARD) = string kosong + perilaku cadangan PRD R04/R12.

## Urutan kerja & gerbang
1. Baca 4 dokumen + panduan Next (layouts-and-pages, linking, server-and-client, images, fonts, metadata, json-ld).
2. risiko.ts + risiko.test.ts dulu (uji ditulis dari tabel kasus, lalu logika). GERBANG: npm test hijau.
3. Aset: proses foto ke src/gambar/ (Python PIL). GERBANG: tiap berkas < 250 KB, tampilkan hasil potongan hero untuk dicek.
4. Fondasi: globals.css, layout.tsx, site.ts, konten.ts, Tombol, Navbar, Footer. Copot animejs/gsap/lenis.
5. Beranda (10 blok, DESIGN §7) + DemoRisiko.
6. Produk, Institusi, Pre-order, Panduan.
7. SEO: metadata per halaman (KONTEN §5), sitemap 5 rute, JSON-LD Product + Organization, OG image dari foto asli.
8. Hapus berkas lama (ARSITEKTUR §2), perbarui README.
9. Verifikasi (ARSITEKTUR §7 + DESIGN §10): test, lint, build, grep teks lama & tanda pisah, Playwright 390/1440 px terang+gelap di 5 halaman, klik preset demo, cek konsol.

## Acceptance Criteria
- [ ] npm test lulus termasuk 7 kasus artikel + kasus batas
- [ ] npm run lint 0 error; npm run build sukses
- [ ] grep di src/: 0 hasil untuk 380.000, 3.500.000, DHT22, LDR, 4,49, Fraunces, kelembaban, animejs, lenis, gsap, "—", "–"
- [ ] Preset Lemari Barat/Timur/Utara di demo menghasilkan 50/30/65 dan status waspada/aman/waspada
- [ ] /pre-order tanpa URL form menampilkan tombol WhatsApp, tanpa iframe kosong
- [ ] Formulir /institusi mengirim ke /api/kontak dan menampilkan galat per field
- [ ] Hero muat satu layar di 1440×800 dan 390×844; nav satu baris di 1024 px
- [ ] Mode gelap terbaca di 5 halaman; tanpa gulir horizontal di 360 px
- [ ] Semua CTA memakai label KONTEN §3

## Stop Conditions
Berhenti dan tanya sebelum:
- Menghapus berkas di luar ARSITEKTUR §2
- Menambah dependensi apa pun
- Mengirim foto/berkas ke layanan eksternal (hapus latar, generator gambar, dsb.)
- Menulis angka/klaim yang tidak ada di KONTEN §1
- Commit atau push (tanya dulu di akhir)
- Gerbang langkah 2 atau 9 gagal dua kali berturut-turut dengan penyebab yang sama

## Progress
Setelah tiap langkah: ✅ [yang selesai] - [berkas]. Di akhir: ringkasan, daftar pertanyaan terbuka PRD §9 yang masih memakai default, dan tangkapan layar.
```

Catatan: prompt ini untuk agen yang punya akses tulis ke sistem. Periksa scope, daftar hapus, dan stop condition sebelum menempel.
