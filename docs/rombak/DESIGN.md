# DESIGN: Sistem Visual Situs JatayuGuard v2

## 1. Pembacaan brief

Situs produk + pre-order untuk perangkat konservasi batik berbasis IoT, dibaca petugas pengadaan museum, pemilik galeri, UMKM, dan kolektor. Bahasanya **label koleksi museum**: data presisi, keterangan yang jelas, tinta nila di atas kain putih, dan satu benda berornamen yang jadi pusat perhatian, yaitu casing gunungan. Fondasinya token CSS Tailwind v4 + gerak CSS native, tanpa pustaka animasi.

Dial: `DESIGN_VARIANCE 6` · `MOTION_INTENSITY 4` · `VISUAL_DENSITY 4`.
Alasan: pembeli institusi butuh kesan tenang dan dapat dipercaya (varians & gerak rendah-sedang), tapi ini tetap halaman jualan yang harus hidup (demo interaktif, foto nyata, satu blok warna penutup).

Yang ditinggalkan dari situs lama: narasi tahapan membatik, tema gelap berganti-ganti per section, Fraunces, emas prada, tirai gunungan, Lenis. Yang dibawa: casing gunungan sebagai ikon, warna nila (dari logo) dan soga (dari casing), disiplin kontras & reduced-motion, formulir yang aksesibel.

## 2. Warna

Satu tema per halaman, otomatis gelap lewat `prefers-color-scheme`. Semua komponen memakai token semantik, tidak ada hex di JSX.

| Token | Terang | Gelap | Peran |
|---|---|---|---|
| `--kain` | `#F4F3EF` | `#0F1218` | latar halaman |
| `--kain-2` | `#EAE8E2` | `#161A22` | latar section selang |
| `--permukaan` | `#FBFAF7` | `#1B202A` | panel & kartu terangkat |
| `--tinta` | `#161A23` | `#ECEBE6` | teks utama |
| `--tinta-redup` | `#4A4F5C` | `#A9ADB8` | teks sekunder |
| `--garis` | `#DCDAD3` | `#2A303B` | pemisah dekoratif SAJA |
| `--garis-input` | `#70747E` | `#6B7080` | batas input & tombol sekunder |
| `--nila` | `#1F3F7A` | `#A7BCEB` | SATU-SATUNYA aksen: tombol primer, tautan, fokus |
| `--nila-tekan` | `#183366` | `#BFD0F2` | hover/aktif tombol primer |
| `--di-atas-nila` | `#F7F6F2` | `#0F1218` | teks di atas nila |
| `--soga` | `#7B3F22` | `#D9A07F` | warna bahan: ikon & sorotan kecil di blok Perangkat. BUKAN CTA |
| `--aman` | `#2D6A45` | `#7CC49A` | status aman |
| `--waspada` | `#8A5A00` | `#E0B25A` | status waspada |
| `--bahaya` | `#A0322A` | `#F08A7E` | status bahaya |

Kontras terukur (WCAG, dihitung 29 Sep 2026):
- Terang di atas `--kain`: tinta 15,68 · tinta-redup 7,38 · nila 9,22 · soga 7,34 · aman 5,80 · waspada 5,34 · bahaya 6,34 · garis-input 4,21
- Terang di atas `--kain-2`: tinta-redup 6,68 · nila 8,36 · waspada 4,84 · garis-input 3,82
- Gelap di atas `--kain`: tinta 15,71 · tinta-redup 8,35 · nila 9,85 · aman 9,12 · waspada 9,54 · bahaya 7,72 · garis-input 3,80
- `--di-atas-nila` di atas `--nila`: 9,47 (terang) · 9,85 (gelap)

Latar status (pil, zona gauge): `color-mix(in srgb, var(--aman) 14%, transparent)`. Teks status di atas latar itu tetap memakai token status penuh.

Aturan:
- Warna status tidak pernah berdiri sendiri: selalu ikon + kata (AMAN / WASPADA / BAHAYA).
- Nila satu-satunya aksen. Tidak ada gradasi, tidak ada glow, tidak ada ungu.
- Tanpa `#000` dan `#fff` murni.

## 3. Tipografi

| Peran | Font | Aturan |
|---|---|---|
| Display & body | **Plus Jakarta Sans** (`next/font/google`, 400/500/600/700/800) | Rancangan Tokotype, huruf buatan Indonesia. Satu keluarga untuk seluruh teks |
| Data sensor | **IBM Plex Mono** (400/500) | HANYA angka bacaan sensor, nilai BRI di demo, nomor sertifikat. Bukan label, bukan eyebrow |

Skala:
| Elemen | Ukuran | Berat | Lainnya |
|---|---|---|---|
| H1 | `clamp(2.25rem, 1.5rem + 2.8vw, 3.75rem)` | 700 | `leading-[1.08] tracking-[-0.025em]`, maks 3 baris di desktop bila berdampingan dengan foto (judul Beranda 3 baris di 1440 px; tombol tetap terlihat di layar pertama) |
| H2 | `clamp(1.75rem, 1.3rem + 1.6vw, 2.625rem)` | 700 | `leading-[1.12] tracking-[-0.02em]` |
| H3 | `1.25rem` | 600 | |
| Body | `1rem` / `1.0625rem` di ≥1024 px | 400 | `leading-[1.65]`, `max-w-[65ch]` |
| Kecil | `0.875rem` | 500 | keterangan foto, catatan |
| Angka besar | `clamp(4rem, 2rem + 8vw, 8rem)` | 800 | `tabular-nums leading-none` |

Penekanan di judul: tebal atau miring dari keluarga yang sama. Tidak ada kata berwarna aksen di judul.

## 4. Bentuk, ruang, bayangan

- Radius: tombol & input `10px`; kartu, panel, foto `16px`; pil status `9999px`. Tidak ada nilai lain.
- Kontainer: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8` (gutter 16 px di ponsel).
- Jarak section: `py-20 md:py-28`. Hero: `pt-10 md:pt-16`, maks `pt-24`.
- Bayangan hanya untuk dua benda terangkat: panel demo BRI dan kartu harga utama. `0 24px 48px -24px color-mix(in srgb, var(--tinta) 22%, transparent)`.
- Pengelompokan lain memakai ruang kosong, `border-t`, atau latar `--kain-2`. Tidak ada kartu untuk sekadar membungkus teks.
- Skala z-index: navbar 40, skip link 50. Tidak ada lainnya.

## 5. Gerak

Pustaka animasi: tidak ada. CSS saja.

| Gerak | Spesifikasi | Alasan |
|---|---|---|
| Muncul saat scroll | `[data-muncul]` → `opacity 0→1`, `translateY(16px→0)`, `animation-timeline: view()`, `animation-range: entry 0% entry 35%`, di dalam `@supports (animation-timeline: view())` DAN `@media (prefers-reduced-motion: no-preference)` | Mengurutkan cerita per blok; tanpa dukungan browser konten langsung tampil |
| Tombol | hover `translateY(-1px)` + warna `--nila-tekan` 150 ms; `:active` `scale(0.98)` | Umpan balik tekan |
| Demo BRI | penanda gauge `transform: translateX()` 300 ms; angka & pil status silang-pudar 200 ms | Menunjukkan perubahan keadaan |
| Tanya jawab | ikon plus berputar 45° saat `details[open]`, 200 ms | Menandai keadaan terbuka |

Easing tunggal: `cubic-bezier(0.2, 0.8, 0.2, 1)`. Durasi 150-300 ms. Foto hero tidak dianimasikan (menjaga LCP).
`prefers-reduced-motion: reduce` mematikan semua transisi & animasi di atas.

## 6. Pola yang dibatasi

- Eyebrow (label kecil kapital di atas judul): maksimal 3 di Beranda. Dipakai hanya di blok Cara kerja ("Batik Risk Index") dan Bukti lapangan ("Uji lapangan"). Sans, bukan mono.
- Tidak ada: tanda pisah panjang di teks tayang, nomor section ("01 /"), label "Langkah 1", titik status dekoratif, pil di atas foto, isyarat "scroll", strip teks dekoratif di bawah hero, tiga kartu fitur identik berjajar, tangkapan layar palsu dari div, emoji.
- Foto: foto asli saja. Keterangan fungsional di bawah foto, di luar gambar.
- Satu blok warna penuh per halaman maksimal (blok Penutup ber-latar `--nila`).

## 7. Tata letak Beranda (setiap blok beda keluarga tata letak)

| # | Blok | Tata letak ≥ 1024 px | < 768 px |
|---|---|---|---|
| 1 | Hero | Grid 12 kolom: teks 7 kolom kiri (H1, subjudul, 2 tombol), foto 5 kolom kanan rasio 4:5 + keterangan | Teks lalu foto rasio 4:3 |
| 2 | Bukti ringkas | Satu baris 4 butir ikon + teks, tanpa kotak, `border-y --garis` | Grid 2×2 |
| 3 | Masalah | Latar `--kain-2`. Kiri: angka besar 88,1% + kalimat angka. Kanan: H2 + 3 penyebab bertumpuk dipisah `border-t` | Angka, lalu H2, lalu penyebab |
| 4 | Cara kerja + demo | H2 terpusat-kiri; 4 langkah berjajar (ikon + verba tebal + satu kalimat); di bawahnya panel demo `--permukaan` berbayangan: kontrol kiri, hasil kanan | Langkah 2×2, panel demo bertumpuk (hasil di atas kontrol) |
| 5 | Bukti lapangan | H2 + isi; rak 3 lemari dalam SATU panel bergaris vertikal (seperti label koleksi), lalu sub-blok kalibrasi: angka "0,20°C" besar kiri, teks kanan | Rak jadi 3 baris bertumpuk |
| 6 | Perangkat | H2 + isi di atas; grid: foto unit kiri (2 kolom × 3 baris) + 6 sel spesifikasi kanan (2 × 3). Sel 2 dan 5 berlatar `color-mix(--soga 10%)` | Foto, lalu spesifikasi 2 kolom × 3 baris |
| 7 | Pembeli pertama | Kutipan besar "Keren dan solutif." kiri (7 kolom) + dua parafrase kecil kanan; baris angka survei di bawah | Bertumpuk |
| 8 | Harga | Dua kartu asimetris 7:5, kartu Satuan utama (garis nila 2 px + bayangan), kartu Institusi latar `--kain-2`; catatan DP, uji coba, jangkar nilai di bawah | Bertumpuk, Satuan dulu |
| 9 | Tanya jawab | Kiri 4 kolom: H2 + tombol Chat WhatsApp. Kanan 8 kolom: akordeon | Bertumpuk |
| 10 | Penutup | Blok penuh `--nila`, H2 + 2 tombol (versi terbalik: tombol primer `--di-atas-nila` bertulisan `--nila`) | Sama, rata kiri |

## 8. Komponen

**Tombol** (`Tombol.tsx`): tinggi 48 px, `px-6`, radius 10 px, `font-semibold`, satu baris (label maks 3 kata).
- `primer`: latar `--nila`, teks `--di-atas-nila`.
- `sekunder`: latar transparan, `border 1.5px --garis-input`, teks `--tinta`.
- `terbalik` (hanya di blok nila): latar `--di-atas-nila`, teks `--nila`.
- Tautan eksternal (WhatsApp, Google Form tab baru) memakai ikon `ArrowUpRight` dan `rel="noopener"`.

**Pil status**: ikon Phosphor (`CheckCircle` aman, `Warning` waspada, `WarningOctagon` bahaya) + kata KAPITAL, `text-sm font-semibold`, latar status 14%.

**Panel demo BRI**:
- Preset: grup 3 tombol bersegmen (Lemari Barat / Timur / Utara) + tombol "Atur ulang".
- Slider: `<input type="range">` native, `accent-color: var(--nila)`, tinggi area sentuh 44 px, label di atas, nilai mono di kanan label, ambang di bawah ("ambang 30°C"). Rentang: suhu 15-40°C step 0,1; RH 30-95% step 0,1; UV 0-4 step 0,01.
- Hasil: angka BRI besar (mono 500, `tabular-nums`), pil status, skala 0-100 dengan tiga zona (0-34, 35-69, 70-100) berlatar status 14% dan penanda posisi nilai (bukan batang progres terisi), rincian tiga skor sebagai teks ("Suhu 15 dari 30"), baris buzzer dengan ikon `SpeakerHigh`, baris saran.
- `aria-live="polite"` pada ringkasan status.

**Formulir**: label di atas input, galat di bawah input (`--bahaya`), input tinggi ≥ 48 px, batas `--garis-input`, fokus `outline 2px --nila offset 2px`.

**Iframe Google Form**: bingkai radius 16 px, `border --garis`, latar putih pudar `--permukaan`, `title="Formulir pre-order JatayuGuard"`, `loading="lazy"`, tinggi 1400 px desktop / 1700 px ponsel (Google Form tidak menyesuaikan tinggi sendiri).

**Navbar**: tinggi 64 px, sticky, latar `--kain` 92% + `backdrop-blur-md` (padat 100% jika `prefers-reduced-transparency`), `border-b --garis`. Logo + wordmark kiri, nav tengah-kanan, tombol **Pre-order sekarang** kanan. < 768 px: logo + tombol ikon menu (`<details>`), panel menu memuat nav + tombol.

**Footer**: latar `--kain-2`, tiga kolom (merek + satu kalimat; tautan halaman; kontak WA/email/Yogyakarta), baris bawah: © 2026 JatayuGuard · Pencatatan Ciptaan No. 001325340.

**Logo**: PNG navy-emas. Di mode gelap, bungkus logo dalam lingkaran/kotak kecil `--di-atas-nila` terang supaya navy tetap terbaca, atau tampilkan wordmark saja. Cek kanal alfa berkas sebelum memutuskan.

## 9. Ikon

Phosphor saja (`@phosphor-icons/react/dist/ssr` di server component), bobot `regular`, ukuran 20 px (inline) / 24 px (blok). Tidak ada SVG ikon buatan tangan.
Peta: Buildings (museum), SealCheck (kalibrasi), FileText (HKI), MapPin (Yogyakarta), Drop (kelembapan), Thermometer (suhu), Sun (UV), WifiHigh, Plug, BellRinging (Telegram), Monitor (dashboard), SpeakerHigh (buzzer), WhatsappLogo, ArrowUpRight, Plus (akordeon), List/X (menu).

## 10. Pemeriksaan sebelum selesai

- [ ] Kontras semua pasangan teks lolos AA di terang DAN gelap (skrip hitung ulang jika token berubah)
- [ ] 0 tanda pisah panjang di teks tayang
- [ ] Hero muat satu layar di 1440×800 dan 390×844: H1 ≤ 3 baris desktop, tombol terlihat tanpa scroll
- [ ] Eyebrow ≤ 3 di Beranda
- [ ] Label CTA sesuai tabel `KONTEN.md §3`, tidak ada niat ganda berlabel beda
- [ ] Setiap blok Beranda memakai keluarga tata letak berbeda
- [ ] Status selalu ikon + kata
- [ ] Reduced motion: tidak ada animasi
- [ ] Tanpa JS: semua teks, menu mobil, tanya jawab jalan
- [ ] Target sentuh ≥ 44 px
