# Evaluasi Desain — Landing Page JatayuGuard

Tanggal: 1 Agustus 2026
Cakupan: seluruh halaman, 5 section, ditinjau dari kode sumber

---

## Ringkasan

**Konsepnya kuat dan orisinal. Eksekusi tiap section-nya jatuh ke template.**

Elemen yang benar-benar khas — demo Batik Risk Index, ritual gunungan, penamaan
tahap membatik — berdiri sebagai pulau di tengah blok-blok layout standar yang
bisa muncul di landing page mana pun.

Risiko terbesar bukan pada palet atau tipografi (keduanya sudah dipikirkan
matang), melainkan pada **struktur layout yang berulang identik lima kali**.

---

## 1. Yang harus dipertahankan

Bagian ini tidak boleh dibongkar saat revisi. Semuanya lahir dari riset nyata,
bukan pola umum.

| Elemen | Kenapa bernilai |
|---|---|
| **Demo Batik Risk Index** | Interaksi nyata dengan logika domain nyata. Ambang RH 65% & 20°C diambil dari proposal; bobot RH 0,55 punya alasan fisik (serat higroskopis). Ini jantung halaman. |
| **Penamaan tahap membatik** | Nglorod → Nyanting → Nyelup → Ngeringkan → Dadi. Struktur halaman ikut mengajarkan proses budaya yang dilindungi produk. |
| **Penguncian peran warna** | Prada hanya untuk CTA & angka penting; Soga hanya aksen kerusakan. Diverifikasi dengan hitungan kontras WCAG, bukan perkiraan. |
| **Ritual gunungan** | Berasal dari riset visual wayang, bukan template hero. |
| **Data & kutipan asli** | 59 responden, Museum Batik Yogyakarta, BPS. Tidak ada satu pun angka karangan. |

---

## 2. Temuan — tanda desain generik

Setiap temuan disertai bukti terukur dari kode.

### 2.1 Kelima section dibuka identik — KRITIS

Terverifikasi 5 dari 5: `eyebrow → judul → paragraf`.

Akibatnya section bisa ditukar urutannya tanpa ada yang menyadari. Padahal tiap
tahap membatik punya karakter berbeda — Nyanting soal presisi, Ngeringkan soal
hasil — dan perbedaan itu tidak tercermin sama sekali di strukturnya.

**Ini temuan dengan dampak terbesar.**

### 2.2 Pola eyebrow "garis pendek + mono uppercase" — TINGGI

Dipakai 5×. Ini salah satu penanda desain AI paling mudah dikenali.

Ironisnya, konsep §10 mengklaim halaman ini lolos dari pola default karena
section-nya dinamai proses nyata — tapi cara menampilkan nama itu justru memakai
bungkus paling generik yang tersedia.

### 2.3 Formula judul `kalimat + klausa berwarna aksen` — TINGGI

Dipakai 5×. Sekali berarti penekanan. Lima kali berarti rumus, dan rumus
terlihat.

### 2.4 Permukaan tanpa hierarki — TINGGI

8 kotak `rounded-sm border` identik: kartu fitur, kutipan narasumber, kartu
harga, panel perangkat, kotak ambang. Semua setara secara visual, jadi tidak ada
yang menonjol — termasuk demo yang seharusnya paling menonjol.

### 2.5 `font-mono` dipakai 19× — SEDANG

Mono seharusnya menandai **data**. Sekarang dipakai untuk eyebrow, tagline,
badge, caption, dan label — jadi dekorasi "biar terkesan teknis".

Akibat sampingannya serius: saat mono akhirnya muncul di angka suhu yang
sesungguhnya, ia sudah kehilangan makna sebagai penanda.

### 2.6 Blok-blok mengikuti daftar template — SEDANG

3 kartu fitur (ikon–judul–deskripsi), 3 angka besar berjajar, 2 kartu testimoni,
2 kartu harga bercentang.

Sebagai pembanding, database pola landing page mengeluarkan resep:
*"Hero + Features + CTA, 3-5 testimonials, card bg #FAFAFA"*. Susunannya sama.

### 2.7 Diagonal parang hanya jadi dekorasi — SEDANG

Konsep §10 membanggakan *"motif diagonal jadi struktur bukan dekorasi"*, tapi
diagonal hanya muncul di 2 divider tipis antar-section. Seluruh layout tetap
grid persegi rapi. Klaim itu belum ditepati.

### 2.8 Hero rata tengah bertumpuk — SEDANG

`eyebrow → judul → paragraf → tagline → 2 tombol → pil badge`, semua center
dengan jarak seragam. Ini susunan hero paling kanonik yang ada.

---

## 3. Rencana revisi

Diurutkan dari dampak terbesar per satuan usaha.

> **Status per 5 Agustus 2026.** R2, R3, R4, dan bagian hero dari R6 sudah
> dikerjakan dan diverifikasi di halaman terender (bukan lagi dari kode saja).
> Angka sesudahnya diukur langsung di DOM:
>
> | | Sebelum | Sesudah |
> |---|---|---|
> | Label mono-uppercase-tracking | 16 | 1 (`Batik Risk Index`) |
> | Simpul teks ber-`font-mono` | 50 | 30, semuanya angka/satuan/kode komponen |
> | Judul berklausa aksen warna | 5 dari 5 | 1 (hero saja) |
> | Tinggi blok hero @1536×674 | 709px (tombol terdorong keluar) | 561px sampai dasar tombol |
> | Tautan nav gagal 44px | 4 | 0 |
> | Pasangan teks gagal kontras AA | 0 | 0 (tidak berubah) |
>
> R1, R5, dan R7 belum dikerjakan.

### R1 — Bongkar rumus pembuka section
**Dampak: sangat tinggi · Usaha: sedang**

Beri tiap tahap logika struktur sendiri:

- **Nyanting** (presisi, canting): judul kecil, angka statistik mendominasi
- **Nyelup** (proses): demo jadi jangkar, blok pengantar dipangkas
- **Ngeringkan** (hasil): angka lebih dulu, penjelasan menyusul
- **Dadi** (selesai): langsung ke tindakan, tanpa pengantar panjang

### R2 — Eyebrow jadi elemen struktural
**Dampak: tinggi · Usaha: rendah**

Buang pola garis+mono. Ganti dengan nomor tahap besar di margin (Fraunces, bukan
mono), atau tempelkan nama tahap ke divider parang sehingga pergantian section
dan penamaannya menjadi satu gerakan.

### R3 — Hentikan formula aksen warna di judul
**Dampak: tinggi · Usaha: rendah**

Pilih **satu** section yang paling butuh penekanan. Sisanya judul polos;
hierarki dibangun lewat ukuran dan ruang.

### R4 — Kurangi mono dari 19× jadi ±6×
**Dampak: sedang-tinggi · Usaha: rendah**

Sisakan hanya untuk: angka suhu/RH di demo, indeks risiko, statistik BPS,
TAM/SAM/SOM, dan harga. Sisanya ke IBM Plex Sans.

### R5 — Hierarki permukaan
**Dampak: sedang-tinggi · Usaha: sedang**

- Demo → permukaan paling menonjol
- Kartu fitur → paling datar, cukup garis pemisah tanpa kotak
- Kutipan narasumber → tanpa border, cukup garis tebal di kiri

### R6 — Hero asimetris
**Dampak: sedang · Usaha: rendah**

Geser blok teks ke kiri, biarkan gunungan kanan bernapas. Buang pil badge, ganti
satu baris teks biasa. Tagline tidak berdiri sendiri di tengah.

### R7 — Diagonal sebagai struktur nyata
**Dampak: tinggi · Usaha: tinggi**

Miringkan garis grid Nyanting mengikuti sudut parang. Susun kartu fitur
bertangga, bukan sejajar. Ini yang membuat klaim konsep §10 benar-benar terbukti.

---

## 4. Catatan proses

**Konsep §10 sudah memeriksa diri terhadap pola AI, tapi hanya pada palet dan
tema — bukan struktur layout.** Di situlah justru masalahnya berada. Pemeriksaan
serupa perlu diulang untuk struktur, bukan hanya warna.

**Evaluasi ini berbasis pembacaan kode, bukan pengamatan visual.** Perlu
diverifikasi ulang dengan melihat halaman terender di perangkat sungguhan.

---

## 5. Yang sudah beres

Agar tidak ikut dibongkar saat revisi:

- Kontras WCAG AA — 7 pasangan warna diverifikasi dengan hitungan luminansi
- `prefers-reduced-motion` — dua lapis (CSS + JS)
- Target sentuh ≥44px — 16 elemen
- Hierarki heading tanpa lompatan, tepat satu `<h1>`
- Nol emoji sebagai ikon
- Zoom tidak dinonaktifkan
- Endpoint formulir kontak — 5 skenario diuji
- Konten tetap terbaca tanpa JavaScript

---

## 6. Sisa pekerjaan sebelum deploy

- [ ] **`public/aset/batik-kain.jpg` bukan foto kain.** Isinya grafik vektor
      parang hitam-putih murni. Dua akibatnya nyata: (1) simulasi kerusakan
      praktis tidak bekerja di sana — `saturate()` tidak punya warna untuk
      diturunkan dan `multiply` tidak menggigit area hitam, jadi tinggal
      lapisan `color` dan garis retak yang terlihat; (2) putih murni di atas
      section Indigo menjadikannya objek paling terang di halaman, mengalahkan
      demo yang seharusnya jadi puncak hierarki. Ganti dengan foto kain
      sungguhan (lihat `public/aset/README.md` untuk spesifikasi).
- [ ] Label CTA `Request Demo` masih bahasa Inggris di halaman yang seluruhnya
      berbahasa Indonesia (navbar, kartu Paket Institusi). Sengaja TIDAK
      diubah: label CTA & nav menyangkut merek dan bisa dipakai analitik.
      Putuskan sendiri — kalau diganti, ubah di `src/lib/site.ts` (`CTA.institusi`),
      termasuk `labelPendek` dan pesan WhatsApp pre-filled-nya.
- [ ] Uji tampilan di ponsel fisik. Peninjauan terakhir tidak bisa mengecilkan
      jendela browser di bawah ~1250px, jadi lebar 360/390px hanya diperiksa
      lewat iframe, bukan perangkat sungguhan.
- [x] Isi nomor WhatsApp di `src/lib/site.ts` (+62 851-2452-2987)
- [ ] Isi env formulir kontak — lihat `.env.example`
- [ ] Verifikasi lisensi gambar batik untuk penggunaan komersial
- [ ] Uji di perangkat fisik: 360px, mode hemat daya, reduced-motion
- [ ] Ganti foto batik dengan koleksi sendiri (opsional, tapi jauh lebih kredibel
      untuk audiens museum)
