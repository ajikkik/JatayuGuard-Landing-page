# PRD: Rombak Situs JatayuGuard v2

Tanggal: 29 September 2026
Status: disetujui untuk dieksekusi
Dokumen pendamping: `KONTEN.md` (fakta & naskah), `ARSITEKTUR.md` (struktur kode), `DESIGN.md` (sistem visual), `PROMPT.md` (instruksi eksekusi)

---

## 1. Latar

Situs lama dibangun dari proposal awal. Sejak itu produk berubah:

- Sensor DHT22 + LDR diganti SHT3x + GUVA-S12SD. Situs lama masih menjual "intensitas cahaya".
- Harga turun dari Rp380.000 ke Rp350.000; paket institusi dari Rp3.500.000 ke Rp3.200.000.
- Rumus Batik Risk Index di situs lama (skor linear, ambang 20°C / 65%) berbeda dari rumus di artikel (skor bertingkat, ambang 30°C / 70% / UV 2,0).
- Muncul bukti baru yang kuat dan belum tampil: uji tiga lemari di Museum Batik Yogyakarta, sertifikat kalibrasi BBSPJIKKP, pencatatan ciptaan, survei 101 responden, tiga penjualan pertama.

Situs lama juga satu halaman panjang yang menyusun narasi sebagai tahapan membatik. Konsepnya indah, tapi pengunjung tidak punya tempat untuk pre-order, membaca spesifikasi lengkap, atau mencari panduan pemakaian.

## 2. Tujuan

1. **Menjual.** Pengunjung paham produk dalam satu layar dan bisa pre-order dalam dua klik.
2. **Meyakinkan pembeli institusi.** Petugas pengadaan museum menemukan bukti (uji lapangan, kalibrasi, HKI) dan jalur penawaran formal.
3. **Mendukung pemilik unit.** Pembeli menemukan panduan pemakaian di satu alamat.
4. **Jujur.** Setiap angka punya sumber di artikel (lihat `KONTEN.md §1`). Tidak ada klaim yang tidak bisa dipertanggungjawabkan di depan juri FIKSI atau petugas pengadaan.

## 3. Bukan tujuan (v2)

- Blog / artikel edukasi berkala. Jadwalkan setelah v2 tayang.
- Toko daring dengan keranjang & pembayaran. Pre-order lewat Google Form + konfirmasi WhatsApp cukup untuk 25 unit per bulan.
- Login pelanggan atau dashboard. Dashboard sudah ada di aplikasi terpisah; situs ini cukup menautkannya.
- Dwibahasa. Semua pembeli saat ini berbahasa Indonesia.
- Analytics pihak ketiga. Tambah setelah domain final.

## 4. Audiens (urutan prioritas mengikuti survei)

| Segmen | Yang dicari | Hambatan | Jawaban situs |
|---|---|---|---|
| Museum & lembaga pelestarian | Bukti kerja di ruang koleksi nyata, dokumen pengadaan, pemasangan & pelatihan | Pengadaan lama, butuh vendor yang kredibel | Studi kasus Museum Batik Yogyakarta, sertifikat kalibrasi, uji coba 30 hari, formulir penawaran |
| Galeri & toko batik | Melindungi stok bernilai tinggi | Ragu manfaat dibanding biaya | Jangkar nilai (7-35% harga selembar batik tulis), paket 10 unit |
| UMKM batik & kolektor pribadi | Alat terjangkau yang gampang dipahami | Tidak paham istilah teknis | Status berlabel kata, demo interaktif, harga Rp350.000, pre-order DP Rp150.000 |
| Juri FIKSI 2026 (sekunder) | Konsistensi strategi pemasaran dengan artikel | - | Pre-order, uji coba gratis, konten edukasi, data sama persis dengan artikel |

## 5. Arsitektur informasi

```
/             Beranda: cerita jualan lengkap, berakhir di harga & pre-order
/produk       Spesifikasi, rumus BRI, kalibrasi, perbandingan, batas kemampuan
/institusi    Paket museum/galeri, alur uji coba, studi kasus, formulir penawaran
/pre-order    Harga, alur pre-order, Google Form tertanam
/panduan      Panduan pemakaian (isi menyusul dari pemilik)
/api/kontak   Endpoint formulir penawaran (sudah ada, dipertahankan)
```

Navigasi utama (satu baris di desktop): **Produk · Institusi · Panduan · [Dashboard]** + tombol **Pre-order sekarang**.
Tautan Dashboard hanya muncul jika URL dashboard diisi di `site.ts`.

## 6. Kebutuhan fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| R01 | Beranda memuat 10 blok sesuai `KONTEN.md §4.1`, urut: hero, bukti ringkas, masalah, cara kerja + demo, bukti museum & kalibrasi, perangkat, pembeli pertama, harga, tanya jawab, penutup | Wajib |
| R02 | Demo BRI interaktif: slider suhu, kelembapan, UV; tiga tombol preset lemari museum; keluaran nilai 0-100, status, rincian Sₜ/Sₕ/Sᵤ, pola buzzer, saran tindakan. Logika sama persis dengan artikel dan diuji unit test | Wajib |
| R03 | Demo bekerja dengan keyboard (range input native) dan tetap menampilkan hasil awal tanpa JavaScript (render server dengan nilai preset Lemari Barat) | Wajib |
| R04 | `/pre-order` menanam Google Form lewat iframe (`?embedded=true`) + tautan "Buka formulir di tab baru". Jika URL kosong, tampilkan tombol WhatsApp berpesan pre-order, tanpa iframe | Wajib |
| R05 | `/institusi` memuat formulir penawaran yang memakai `/api/kontak` (validasi, honeypot, pembatas laju tetap) | Wajib |
| R06 | `/panduan` menampilkan daftar bab; bab yang isinya sudah diketahui dari artikel ditulis, sisanya bertanda "Segera tersedia". Struktur siap menerima isi dari pemilik tanpa ubah tata letak | Wajib |
| R07 | Semua CTA memakai label & tujuan dari tabel `KONTEN.md §3` | Wajib |
| R08 | Satu sumber data harga & kontak (`site.ts`); satu sumber naskah (`konten.ts`) | Wajib |
| R09 | Metadata per halaman, sitemap berisi 5 halaman, JSON-LD `Product` (harga IDR, `availability: PreOrder`) dan `Organization` | Wajib |
| R10 | Gambar OG baru dari foto produk asli | Sebaiknya |
| R11 | Mode gelap otomatis mengikuti `prefers-color-scheme` | Wajib |
| R12 | Tautan dashboard pelanggan di navbar (jika URL tersedia) | Sebaiknya |

## 7. Kebutuhan non-fungsional

| Area | Target |
|---|---|
| Performa | LCP < 2,5 s di 4G; foto hero lewat `next/image` `priority`; tidak ada gambar > 250 KB setelah optimasi; tanpa pustaka animasi |
| Aksesibilitas | WCAG 2.2 AA: kontras teks ≥ 4,5:1, batas input ≥ 3:1, fokus terlihat, target sentuh ≥ 44 px, satu `<h1>` per halaman, status tidak hanya lewat warna, `prefers-reduced-motion` dihormati |
| Tanpa JS | Semua konten terbaca; menu mobil jalan (`<details>`); tanya jawab jalan (`<details>`) |
| Responsif | Diperiksa di 360, 390, 768, 1024, 1440 px; tanpa gulir horizontal |
| Keamanan | Header keamanan dipertahankan; kredensial hanya di env; iframe hanya dari `docs.google.com` |
| SEO | URL bersih berbahasa Indonesia, `robots` & `sitemap` memakai `ALAMAT_SITUS` |

## 8. Ukuran keberhasilan

| Metrik | Cara ukur | Target awal |
|---|---|---|
| Pengisian pre-order | Respons Google Form per bulan | ≥ 16 unit/bulan (titik impas artikel) |
| Permintaan penawaran institusi | Email dari `/api/kontak` | ≥ 3 per bulan pertama (kuota uji coba) |
| Klik WhatsApp | Hitung manual chat masuk berpesan terisi | Tercatat per minggu |
| Kualitas | Lighthouse mobile | Performa ≥ 90, Aksesibilitas ≥ 95, SEO ≥ 95 |

## 9. Pertanyaan terbuka (default dipakai sampai pemilik menjawab)

| # | Pertanyaan | Default saat eksekusi |
|---|---|---|
| Q1 | URL Google Form pre-order? | TERJAWAB: form milik pemilik sudah tertanam di `/pre-order` |
| Q2 | Cara & waktu pelunasan setelah DP Rp150.000? Estimasi kirim? | TERJAWAB dari form: lunas saat unit siap, estimasi 7 hari (O02, O04) |
| Q3 | Garansi & layanan purna jual? | TERJAWAB: garansi & maintenance gratis 3 bulan (H09) |
| Q4 | Kuota uji coba 30 hari untuk tiga institusi pertama masih terbuka? | Ditampilkan apa adanya (H04) |
| Q5 | Izin menyebut nama & jabatan pemberi testimoni, dan kutipan aslinya? | Hanya "keren dan solutif" sebagai kutipan; lainnya parafrase tanpa nama orang |
| Q6 | Tampilkan nama tim & sekolah di `/produk`? | Ya, satu blok kecil |
| Q7 | URL dashboard pelanggan? | TERJAWAB dari panduan: `https://jatayuguard.vercel.app`, tampil di navbar |
| Q8 | Domain final? | `NEXT_PUBLIC_SITE_URL` tetap dari env |
| Q9 | Pengiriman & pemasangan untuk luar Yogyakarta? | TERJAWAB dari form: ekspedisi atau ambil sendiri (O03) |
| Q10 | Berkas panduan (format & isi)? | TERJAWAB: PDF B7, 17 bab tampil di `/panduan` + unduhan PDF |
| Q11 | Boleh menampilkan foto sertifikat kalibrasi & surat pencatatan ciptaan secara utuh? | Tampilkan nomor & tanggal saja; foto sertifikat tidak diunggah |
| Q13 | Ambang UV bawaan: artikel 2,0 vs panduan PDF 1,0? | TERJAWAB: situs memakai 2,0 (artikel). PDF unduhan masih 1,0 sampai direvisi |
| Q12 | Saran tindakan per faktor di demo? | TERJAWAB: memakai bab 12 panduan (G12) |

## 10. Usulan isian Google Form pre-order

1. Nama lengkap (wajib)
2. Nomor WhatsApp (wajib)
3. Email
4. Anda membeli sebagai: Kolektor pribadi / UMKM batik / Galeri atau toko batik / Museum atau lembaga / Lainnya (wajib)
5. Jumlah unit (wajib, angka)
6. Kota / kabupaten dan alamat pengiriman (wajib)
7. Unit akan dipasang di: Lemari kayu / Vitrin kaca / Ruang penyimpanan / Lainnya
8. Apakah ada Wi-Fi 2,4 GHz di lokasi pemasangan? Ya / Tidak / Tidak tahu (wajib; ESP8266 hanya mendukung 2,4 GHz)
9. Catatan

Jangan memakai pertanyaan unggah berkas (bukti transfer): Google Form memaksa responden login akun Google untuk itu. Konfirmasi DP lewat WhatsApp.

## 11. Risiko

| Risiko | Mitigasi |
|---|---|
| Data situs tidak sama dengan artikel yang dinilai juri | Lembar fakta ber-ID; pemeriksaan grep angka lama sebelum selesai |
| Google Form tertanam terlihat asing dan tinggi tetap | Bingkai iframe dengan judul & alur pre-order di atasnya; tautan tab baru |
| Foto lapangan beresolusi terbatas (599-1600 px) | Pakai ukuran tampil sesuai resolusi; foto hero 1400 px dipotong 4:3 |
| Menghapus bahasa visual lama (tahapan membatik) terasa kehilangan identitas | Identitas pindah ke benda nyata: casing gunungan, foto museum, warna nila dari logo & soga dari casing |
