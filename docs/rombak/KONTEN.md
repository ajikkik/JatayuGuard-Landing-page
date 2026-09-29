# KONTEN: Lembar Fakta & Naskah Situs JatayuGuard

Sumber: `JatayuGuard_Artikel_Ilmiah_FIKSI_2026_revisi4.docx` (fakta F/B/L/K/P/H/T), `Buku_Panduan_JatayuGuard_B7.pdf` (fakta G), dan Google Form pre-order (fakta O), semuanya dibaca 29 September 2026. Bila artikel dan panduan berbeda, artikel menang kecuali pemilik memutuskan lain.
Setiap angka di situs WAJIB punya ID fakta dari tabel di bawah. Angka tanpa ID tidak boleh tayang.

---

## 1. Lembar fakta (terkunci)

### Produk & teknis
| ID | Fakta | Sumber di artikel |
|---|---|---|
| F01 | Membaca suhu, kelembapan relatif (RH), dan ultraviolet (UV) | Abstrak, §1 |
| F02 | Sensor SHT3x (I2C, alamat 0x44) untuk suhu & RH, galat lembar data ±0,2°C dan ±2% | §2.2, §3.3 |
| F03 | Sensor GUVA-S12SD untuk UV, peka 280-380 nm, tidak terpengaruh cahaya tampak | §2.2, §3.3 |
| F04 | Otak: ESP8266 Wemos D1 Mini ber-Wi-Fi | §3.3 |
| F05 | Tampilan lokal: LCD I2C + buzzer; casing PLA cetak 3D berbentuk gunungan; adaptor 5 V | §3.3 |
| F06 | Kirim data ke basis data cloud (Supabase) tiap 30 detik | Abstrak, §4.1.1 |
| F07 | Dashboard web menampilkan suhu, RH, UV, ambang, dan status BRI semua alat secara real-time, plus penanda alat berhenti mengirim data | §4.1.1, Gambar 2 |
| F08 | Notifikasi Telegram otomatis saat status bukan aman | §4.1.1, Tabel 2, Gambar 4d |
| F09 | Daya di bawah 1 W; casing PLA berbahan nabati | §4.4 |
| F10 | Koneksi putus: data disimpan sementara, dashboard menandai alat terputus | §4.3 |
| F11 | Ambang bisa diubah per perangkat oleh pemilik koleksi | §3.1.4 |
| F12 | Program tercatat di Kementerian Hukum: Surat Pencatatan Ciptaan No. 001325340 (hak cipta program komputer, BUKAN paten) | §4.2, Lampiran D |
| F13 | Tahap berikutnya: ambang bawah kelembapan dan uji enam bulan di ruang koleksi mitra | §5 |

### Batik Risk Index (BRI)
| ID | Fakta |
|---|---|
| B01 | BRI = Sₜ + Sₕ + Sᵤ, rentang 0-100 |
| B02 | Sₜ = 30 jika T > Tmax; 15 jika Tmax−2 < T ≤ Tmax; 0 jika T ≤ Tmax−2 |
| B03 | Sₕ = 35 jika H > Hmax; 18 jika Hmax−5 < H ≤ Hmax; 0 jika H ≤ Hmax−5 |
| B04 | Sᵤ = 35 jika U ≥ Umax; 18 jika 0,5·Umax ≤ U < Umax; 0 jika U < 0,5·Umax |
| B05 | Ambang bawaan: Tmax 30°C, Hmax 70%, Umax 2,0 (indeks UV). Disesuaikan dengan iklim Yogyakarta |
| B06 | Status: 0-34 aman, 35-69 waspada, 70 ke atas bahaya |
| B07 | Buzzer: aman diam; waspada 4 nada pendek; bahaya nada panjang (Lampiran A) |
| B08 | UV berbobot setara kelembapan karena pudar akibat UV tidak bisa dipulihkan; suhu hanya mempercepat reaksi |

### Uji lapangan & kalibrasi
| ID | Fakta |
|---|---|
| L01 | Studi kasus: tiga lemari penyimpanan kain batik di ruang koleksi Museum Batik Yogyakarta, satu unit per lemari |
| L02 | Lemari Batik Barat: 29,9°C, 74,8% (ambang 30,0°C / 70%) → BRI 50, waspada |
| L03 | Lemari Batik Timur: 30,4°C, 58,5%, UV 0,46 (ambang 30,0°C / 70% / 2,0) → BRI 30, aman |
| L04 | Lemari Batik Utara: 30,3°C, 62,2% (ambang 30,0°C / 60%) → BRI 65, waspada |
| L05 | Selisih kelembapan antarlemari 16,3 poin, alasan ambang per ruang |
| L06 | Notifikasi Telegram waspada bernilai 48 pada 30,6°C dan 69,1% (Lemari Batik Timur) |
| L07 | Rekaman satu jam: kelembapan stabil di kisaran 58%, rata-rata 58,6% |
| L08 | Suhu 29,9-30,4°C di tiga lemari melampaui ISO 139 dan SNI 03-6572-2001; 74,8% melampaui ISO 139, Kepmenkes 1405/2002, dan pedoman IIC/ICOM-CC |
| K01 | Laboratorium Kalibrasi BBSPJIKKP mengalibrasi SATU unit pada 16-17 September 2026, Sertifikat No. 1108/LABKAL/IX/2026, metode DKD-R 5-8 |
| K02 | Koreksi suhu −0,10 / +0,20 / +0,20°C pada 15,5 / 25,2 / 35,2°C, ketidakpastian 0,28°C |
| K03 | Koreksi RH −4,3 / −2,4 / +0,6% pada 33 / 51 / 68%, ketidakpastian 1,8% pada 23°C (k = 2, kepercayaan 95%) |
| K04 | Koreksi suhu terbesar 0,20°C, jauh di bawah lebar zona status 2°C; setelah koreksi, status ketiga lemari tidak berubah |
| K05 | Perangkat belum menggantikan alat ukur laboratorium terakreditasi |

### Pasar & pembeli
| ID | Fakta |
|---|---|
| P01 | Survei 101 responden (didominasi pelajar & mahasiswa) |
| P02 | Dari 59 penyimpan kain batik: 88,1% belum pernah mengukur suhu/kelembapan ruang simpan; 44,1% pernah menemui kerusakan |
| P03 | 61,4% responden menilai museum/galeri batik paling membutuhkan perangkat ini |
| P04 | Skor kemanfaatan 4,27/5; relevansi budaya casing 4,24/5; keterpahaman indeks 3,99/5 (alasan status berlabel kata jadi keluaran utama) |
| P05 | 81,2% dari 80 penjawab bersedia atau mungkin bersedia membeli pada Rp350.000 |
| P06 | Penjualan awal: 1 unit Agustus, 2 unit September 2026 (pendapatan Rp1.050.000). Pembeli: Museum Batik Yogyakarta, seorang pecinta batik, satu UMKM batik |
| P07 | Kutipan langsung satu-satunya: edukator & creative designer museum menyebut alat ini "keren dan solutif". Tanggapan lain di artikel berupa parafrase |
| P08 | Wawancara ahli meminta pemantauan langsung, elemen visual casing, dan sensor UV pengganti LDR. Ketiganya sudah diterapkan |
| P09 | Harga selembar batik tulis premium di Yogyakarta Rp1.000.000-5.000.000; harga unit setara 7-35% darinya |

### Penawaran
| ID | Fakta |
|---|---|
| H01 | Satuan Rp350.000: unit siap pasang + akun dashboard + notifikasi |
| H02 | Paket institusi 10 unit Rp3.200.000 (Rp320.000 per unit) |
| H03 | Pre-order dengan uang muka Rp150.000 per unit |
| H04 | Uji coba gratis 30 hari bagi tiga institusi pertama |
| H05 | Institusi di Yogyakarta: pengantaran, pemasangan di lemari/vitrin, penyetelan ambang, pelatihan petugas |
| H06 | Pembeli satuan & luar daerah: penggantian sensor bermasalah, dukungan lewat kanal pesan |
| H07 | Kapasitas produksi 25 unit per bulan, dirakit di Yogyakarta |
| H08 | Mulai bulan ketujuh menjangkau luar Yogyakarta lewat reseller |
| H09 | Garansi dan maintenance gratis 3 bulan sejak pembelian; garansi mencakup kerusakan komponen dan penggantian sensor dalam pemakaian wajar (keputusan pemilik 29 Sep 2026 + panduan bab 16) |

### Buku panduan (PDF B7, 28 halaman, 17 bab)
| ID | Fakta |
|---|---|
| G02 | Isi kemasan: unit, adaptor 5 V, kartu panduan ber-QR. Butuh Wi-Fi 2,4 GHz (5 GHz tidak didukung). Tanpa Wi-Fi alat tetap mengukur, menghitung risiko, dan membunyikan alarm |
| G08 | Tanda * di layar = Mode Mandiri: tetap mengukur & alarm, data tidak terkirim |
| G10 | Ambang diubah lewat Konfigurasi di dashboard. PDF menulis ambang UV bawaan 1,0; situs memakai 2,0 mengikuti artikel (keputusan pemilik) |
| G12 | Saran tindakan per peringatan (kelembapan, suhu, UV, offline) |
| G15 | Batasan: deteksi kebocoran UV bukan kepatuhan standar museum, tidak mengukur lux, tanpa baterai, tidak tahan air, memantau bukan mengendalikan, satu unit satu ruang |
| G16 | Garansi gugur bila dibongkar, terkena cairan, terjatuh, adaptor tak sesuai. Institusi DIY: antar, pasang, setel ambang, daftarkan akun, latih petugas |
| G17 | LCD 16×2; baca sensor tiap 2 detik; kirim tiap 30 detik (Mode Mandiri 15 menit); peringatan offline setelah 10 menit |
| G-url | Dashboard `jatayuguard.vercel.app`, bot Telegram `@JatayuGuard_Bot` |

### Formulir pre-order (Google Form)
| ID | Fakta |
|---|---|
| O01 | Harga sudah termasuk akun dashboard dan notifikasi Telegram tanpa biaya langganan di tahun pertama, serta garansi 3 bulan |
| O02 | DP Rp150.000 per unit / Rp1.500.000 per paket institusi; unit siap sekitar 7 hari setelah DP terkonfirmasi |
| O03 | Pengiriman: diantar & dipasang tim (khusus DIY), ekspedisi (ongkir ditagih saat pelunasan), atau ambil sendiri |
| O04 | Pelunasan saat unit siap dikirim/dipasang; DP tidak kembali bila pembeli membatalkan; belum lunas 3×24 jam setelah pemberitahuan = batal, DP hangus |
| O05 | Bukti transfer dikirim lewat WhatsApp dengan menyebut nama pemesan |

### Tim
| ID | Fakta |
|---|---|
| T01 | Muhammad Habibi dan Jatayu Aji Kusuma, SMK Negeri 2 Yogyakarta |
| T02 | Kontak: WhatsApp +62 851-2452-2987, email jatayuguard.id@gmail.com (dari `src/lib/site.ts`) |

---

## 2. Klaim terlarang

Klaim berikut ada di situs lama atau terdengar wajar, tapi TIDAK didukung artikel. Jangan tayangkan kecuali pemilik mengonfirmasi (lihat PRD §9).

| Klaim | Alasan |
|---|---|
| DHT22, LDR, "intensitas cahaya" | Sudah diganti SHT3x & GUVA-S12SD |
| Rp380.000, Rp3.500.000 | Harga lama; artikel: Rp350.000 & Rp3.200.000 |
| 4,49/5, 89,5%, 69,5%, 96,6%, "59 responden" sebagai total survei | Data survei lama |
| Garansi 1 tahun | Kebijakan berlaku: garansi & maintenance 3 bulan (H09) |
| Add-on fan & dehumidifier, "mengendalikan kelembapan" | Tidak ada di artikel; JatayuGuard memantau dan memberi peringatan |
| "Setiap unit terkalibrasi" | Yang dikalibrasi SATU unit (K01) |
| "Mencegah kerusakan" sebagai jaminan | Produk memberi peringatan dini; tindakan tetap di tangan pengelola |
| "Dipercaya banyak museum" | Satu museum membeli (P06) |
| "Paten" | Yang ada pencatatan ciptaan program (F12) |
| Foto render `ChatGPT Image Sep 22 ...png` sebagai foto produk | Render AI, bentuk & warnanya beda dari unit asli |
| Kutipan langsung selain "keren dan solutif" | Tanggapan lain berupa parafrase (P07) |
| 5.946 unit usaha, US$30,62 juta ekspor | Data lama; artikel sekarang memakai ~6.000 usaha untuk TAM, materi investor, tidak perlu di situs |

---

## 3. Suara & gaya tulis

- Bahasa Indonesia baku yang hangat. Sapa pembaca dengan "Anda". Tim menyebut diri "kami".
- Kalimat aktif, pelaku jelas. "JatayuGuard mengirim pesan", bukan "pesan dikirimkan".
- Angka spesifik mengalahkan kata sifat. "Tiap 30 detik", bukan "real-time yang cepat".
- DILARANG: tanda pisah panjang (— dan –), pola "bukan X, melainkan Y" / "bukan sekadar", kata pengisi (sangat, benar-benar, sebenarnya, tentunya, hanya saja, pada dasarnya), jargon kosong (inovatif, revolusioner, canggih, solusi terbaik, seamless), tanda seru, emoji.
- Rentang angka memakai tanda hubung: 0-100, 280-380 nm, 16-17 September.
- Istilah tetap: "Batik Risk Index (BRI)" saat pertama muncul, lalu "BRI". Status selalu huruf kecil di kalimat (aman, waspada, bahaya) dan KAPITAL hanya di label status UI.
- Pakai "kelembapan" (bukan "kelembaban"), "ultraviolet (UV)", "lemari atau vitrin".

### Label CTA (satu label per niat, dipakai sama persis di seluruh situs)
| Niat | Label | Tujuan |
|---|---|---|
| Pre-order | **Pre-order sekarang** | `/pre-order` |
| Institusi | **Minta penawaran** | `/institusi#penawaran` |
| Tanya cepat | **Chat WhatsApp** | wa.me dengan pesan terisi |
| Panduan | **Baca panduan** | `/panduan` |

---

## 4. Naskah per halaman

Angka dalam kurung siku `[F02]` adalah rujukan fakta, tidak ikut tayang.

### 4.1 Beranda `/`

**Hero**
- H1 (pilihan utama): **Ketahui risiko lemari batik Anda sebelum kainnya rusak.**
  - Alternatif A: *Lemari batik terlalu lembap? Anda tahu lebih dulu.* (pertanyaan menyentuh rasa sakit)
  - Alternatif B: *Suhu, kelembapan, dan UV lemari batik dalam satu status.* (fungsional, cocok untuk pengadaan)
- Subjudul (19 kata): JatayuGuard membaca suhu, kelembapan, dan ultraviolet tiap 30 detik, lalu mengirim status aman, waspada, atau bahaya ke Telegram Anda. [F01, F06, F08, B06]
- CTA: **Pre-order sekarang** (primer) · **Minta penawaran** (sekunder)
- Visual: foto unit terpasang di lemari Museum Batik Yogyakarta (Gambar 4a). Keterangan di bawah foto: "Terpasang di Lemari Batik Barat, Museum Batik Yogyakarta."

**Bukti ringkas** (satu baris di bawah hero, tanpa judul)
- Diuji di Museum Batik Yogyakarta [L01]
- Dikalibrasi di Lab BBSPJIKKP [K01]
- Hak cipta program No. 001325340 [F12]
- Dirakit di Yogyakarta [H07]

**Masalah**
- Angka besar: **88,1%** [P02]
- Kalimat angka: pemilik koleksi batik yang kami survei belum pernah mengukur suhu atau kelembapan ruang simpannya. 44,1% pernah menemukan kainnya rusak.
- H2: **Kain batik rusak dari udara di dalam lemari.**
- Tiga penyebab (daftar bertumpuk, bukan kartu):
  - **Kelembapan.** Udara lembap yang bertahan lama mengundang jamur. Kelembapan yang naik turun membuat serat mengembang dan menyusut sampai lemah.
  - **Suhu.** Udara panas mempercepat reaksi kimia di serat dan zat warna.
  - **Ultraviolet.** UV memutus ikatan zat warna dan rantai selulosa. Soga, indigo, dan mengkudu yang sudah pudar tidak bisa kembali. [B08]
- Penutup blok: Termohigrometer biasa menampilkan angka dan menyerahkan tafsirnya kepada Anda. JatayuGuard menafsirkannya.

**Cara kerja + demo BRI**
- H2: **Tiga sensor, satu status yang langsung Anda pahami.**
- Empat langkah (verba sebagai label, tanpa "Langkah 1"):
  - **Pasang.** Tempel unit di dinding lemari atau vitrin, sambungkan adaptor 5 V. Dayanya di bawah 1 W. [F05, F09]
  - **Baca.** SHT3x membaca suhu dan kelembapan, GUVA-S12SD membaca UV, tiap 30 detik. [F02, F03, F06]
  - **Nilai.** JatayuGuard menghitung Batik Risk Index 0-100 dari ambang yang Anda atur per lemari. [B01, F11]
  - **Kabari.** Layar dan buzzer di lemari, dashboard web, dan pesan Telegram saat status bukan aman. [F07, F08, B07]
- Judul demo: **Coba hitung sendiri**
- Keterangan demo: Geser suhu, kelembapan, dan UV. Atau muat data asli dari tiga lemari Museum Batik Yogyakarta.
- Tombol preset: Lemari Barat · Lemari Timur · Lemari Utara [L02-L04]
- Keluaran per status:
  - AMAN: Kondisi lemari dalam batas. Buzzer diam.
  - WASPADA: Ada faktor yang mendekati atau melewati ambang. Buzzer berbunyi 4 nada pendek dan Telegram mengirim peringatan.
  - BAHAYA: Beberapa faktor melewati ambang. Buzzer berbunyi panjang. Periksa lemari sekarang.
- Saran tindakan per faktor dominan (saran umum konservasi, WAJIB ditinjau pemilik sebelum tayang):
  - Kelembapan: Buka sirkulasi udara lemari, tambahkan penyerap lembap, periksa rembesan.
  - Suhu: Jauhkan lemari dari dinding yang terpapar matahari, perbaiki sirkulasi ruang.
  - UV: Tutup sumber cahaya matahari langsung, pakai tirai atau film penahan UV.

**Bukti: museum & laboratorium**
- H2: **Diuji di tiga lemari Museum Batik Yogyakarta.**
- Isi: Tiap lemari mendapat ambangnya sendiri. Selisih kelembapan antarlemari mencapai 16,3 poin, jadi satu ambang untuk semua ruang tidak cukup. [L05]
- Rak data (3 lemari): nama, suhu, RH, UV bila ada, ambang, BRI, status. [L02-L04]
- Sub-blok kalibrasi, H3: **Dikalibrasi di laboratorium.**
  - Laboratorium Kalibrasi BBSPJIKKP membandingkan satu unit JatayuGuard dengan termometer dan higrometer standar pada 16-17 September 2026. Koreksi suhu terbesar 0,20°C. Setelah koreksi, status ketiga lemari tetap sama. [K01, K04]
  - Baris kecil: Sertifikat No. 1108/LABKAL/IX/2026.

**Perangkat**
- H2: **Gunungan di pintu lemari.**
- Isi: Gunungan wayang menandai pembuka dan penjaga lakon. Kami mencetaknya dari PLA berbahan nabati dan menanam layar LCD di dadanya, supaya petugas bisa membaca kondisi lemari tanpa membuka ponsel. Responden menilai relevansi budaya casing ini 4,24 dari 5. [F05, F09, P04]
- Bento 6 sel (tepat 6, tanpa sel kosong):
  1. **Suhu & kelembapan** · SHT3x, galat ±0,2°C dan ±2% [F02]
  2. **Ultraviolet** · GUVA-S12SD, 280-380 nm [F03]
  3. **Wi-Fi** · kirim data tiap 30 detik [F04, F06]
  4. **Tanda di lemari** · layar LCD dan buzzer tiga pola [F05, B07]
  5. **Hemat daya** · adaptor 5 V, di bawah 1 W [F05, F09]
  6. **Dari jauh** · dashboard web dan Telegram [F07, F08]

**Pembeli pertama**
- H2: **Tiga pembeli pertama.**
- Museum Batik Yogyakarta, edukator & creative designer: "Keren dan solutif." Museum mendukung pemakaiannya karena alarmnya membantu pengelola menjaga aset batik. [P06, P07]
- Seorang pecinta batik: menilai desain gunungannya estetik dan harganya terjangkau untuk merawat koleksi. (parafrase, tanpa tanda kutip)
- Pemilik UMKM batik: lebih tenang karena suhu, kelembapan, dan UV ruang simpannya terpantau kapan saja. (parafrase, tanpa tanda kutip)
- Baris angka survei: Skor kemanfaatan 4,27 dari 5. 81,2% penjawab bersedia atau mungkin membeli di Rp350.000. [P04, P05]
- MENUNGGU: kutipan asli + izin nama/jabatan dari pemilik (PRD §9).

**Harga**
- H2: **Satu unit untuk satu lemari.**
- Kartu Satuan: **Rp350.000** per unit. Untuk kolektor, UMKM, dan toko batik. Isi: unit siap pasang, akun dashboard web, notifikasi Telegram, penggantian sensor bermasalah, dukungan lewat WhatsApp. CTA **Pre-order sekarang**. [H01, H06]
- Kartu Institusi: **Rp3.200.000** per 10 unit (Rp320.000 per unit). Untuk museum dan galeri. Isi: semua isi Satuan, ditambah pengantaran, pemasangan di lemari atau vitrin, penyetelan ambang per lemari, dan pelatihan petugas (wilayah DIY). CTA **Minta penawaran**. [H02, H05]
- Catatan pre-order: Pre-order cukup dengan uang muka Rp150.000 per unit. [H03]
- Catatan uji coba: Tiga institusi pertama bisa mencoba gratis selama 30 hari. [H04]
- Jangkar nilai: Harga satu unit setara 7-35% harga selembar batik tulis premium. [P09]

**Tanya jawab** (akordeon `<details>`)
1. *Apakah butuh Wi-Fi?* Ya. Unit memakai ESP8266 yang tersambung ke Wi-Fi 2,4 GHz untuk mengirim data ke dashboard dan Telegram. [F04] (JANGAN klaim unit bekerja tanpa Wi-Fi: flowchart Lampiran A menunggu Wi-Fi tersambung sebelum membaca sensor. Tambahkan hanya jika pemilik memastikan.)
2. *Bagaimana kalau internet putus?* Unit menyimpan data sementara, dan dashboard menandai alat yang berhenti mengirim data. [F10]
3. *Bisakah ambangnya diubah?* Bisa, per perangkat. Lemari berisi batik tua bisa memakai ambang kelembapan lebih ketat, seperti Lemari Batik Utara yang memakai 60%. [F11, L04]
4. *Seberapa akurat?* Satu unit sudah dikalibrasi di BBSPJIKKP dengan koreksi suhu terbesar 0,20°C. JatayuGuard cocok untuk memantau dan memberi peringatan. Untuk pengukuran resmi, pakai alat ukur laboratorium terakreditasi. [K01, K04, K05]
5. *Apakah JatayuGuard mengatur kelembapan?* Tidak. JatayuGuard memantau dan memberi peringatan. Tindakan pengendalian tetap di tangan Anda. [§2]
6. *Satu unit untuk berapa lemari?* Satu unit untuk satu lemari atau vitrin, karena kondisi tiap lemari bisa berbeda jauh. [L05]
7. *Bisa dikirim ke luar Yogyakarta?* [MENUNGGU jawaban pemilik: ongkir, pemasangan mandiri dengan panduan] [H06]
8. *Kapan unit pre-order dikirim?* [MENUNGGU estimasi dari pemilik] Kami merakit sampai 25 unit per bulan. [H07]
9. *Garansi?* [MENUNGGU kebijakan pemilik. Jangan isi sendiri.]

**Penutup**
- H2: **Mulai dari satu lemari.**
- CTA: **Pre-order sekarang** · **Chat WhatsApp**

### 4.2 Produk `/produk`
- H1: **Spesifikasi dan cara kerja JatayuGuard**
- Pengantar (≤25 kata): Semua yang perlu Anda ketahui sebelum membeli: isi perangkat, cara BRI menghitung risiko, hasil kalibrasi, dan batas kemampuannya.
- Blok **Isi perangkat**: dikelompokkan jadi 3 kluster (Sensor, Pemroses & koneksi, Tampilan & daya). [F02-F06, F09]
- Blok **Cara BRI menghitung**: tabel tiga baris Sₜ/Sₕ/Sᵤ dengan bobot 30/35/35 dan aturan ambang [B01-B04], ambang bawaan [B05], zona status + pola buzzer [B06, B07], alasan bobot UV [B08].
- Blok **Dashboard & Telegram**: tangkapan layar dashboard (Gambar 2) dan notifikasi (Gambar 4d), keterangan fungsi. [F07, F08, F10]
- Blok **Kalibrasi**: tabel koreksi suhu & RH [K02, K03], nomor sertifikat [K01], kalimat batas [K05].
- Blok **Dibanding alat lain** (matriks 4 kolom, 5 baris; ikon cek/silang + teks, bukan warna saja):
  | | Termohigrometer digital | Sensor rumah pintar Wi-Fi | UV meter genggam | JatayuGuard |
  |---|---|---|---|---|
  | Suhu & kelembapan | ya | ya | tidak | ya |
  | Ultraviolet | tidak | tidak | ya, saat diukur | ya, tiap 30 detik |
  | Rekaman jarak jauh | tidak | ya | tidak | ya |
  | Ambang konservasi batik | tidak | tidak | tidak | ya |
  | Status risiko per lemari | tidak | tidak | tidak | ya |
- Blok **Batas yang perlu Anda tahu**: belum ada ambang bawah kelembapan (sedang dikembangkan) [F13]; butuh Wi-Fi 2,4 GHz untuk data jarak jauh; tidak menggantikan alat ukur terakreditasi [K05].
- Blok **Pembuat**: Dirancang Muhammad Habibi dan Jatayu Aji Kusuma, SMK Negeri 2 Yogyakarta. Program tercatat dengan No. 001325340. [T01, F12] (tampil hanya jika pemilik setuju, PRD §9)
- CTA akhir: **Pre-order sekarang**

### 4.3 Institusi `/institusi`
- H1: **JatayuGuard untuk museum, galeri, dan toko batik**
- Pengantar: Pantau semua lemari dan vitrin koleksi dari satu dashboard, dengan ambang yang kami setel bersama petugas Anda.
- Blok **Yang Anda dapat** (paket 10 unit Rp3.200.000) [H02, H05]
- Blok **Alurnya** (verba sebagai label): Demo di lokasi → Uji coba gratis 30 hari (tiga institusi pertama) → Pemasangan & penyetelan ambang → Pelatihan petugas [H04, H05]
- Blok **Studi kasus Museum Batik Yogyakarta**: foto pemasangan (Gambar 4b), rak data 3 lemari, rekaman satu jam [L01-L07], posisi terhadap standar [L08].
- Blok **Dokumen untuk pengadaan**: Sertifikat kalibrasi No. 1108/LABKAL/IX/2026, Surat Pencatatan Ciptaan No. 001325340, lembar spesifikasi. Cara dapat: minta lewat formulir. (Unduhan PDF hanya jika pemilik menyediakan berkasnya.)
- Formulir `#penawaran`, H2: **Minta penawaran**. Keterangan: Ceritakan jumlah lemari dan lokasinya. Kami membalas lewat email dalam 1×24 jam. Tombol kirim: **Kirim permintaan**.

### 4.4 Pre-order `/pre-order`
- H1: **Pre-order JatayuGuard**
- Pengantar: Amankan unit Anda dengan uang muka Rp150.000 per unit. [H03]
- Ringkasan harga (Satuan & Institusi, komponen harga yang sama dengan Beranda).
- Alur (verba sebagai label):
  - **Isi formulir.** Data kontak, jumlah unit, dan lokasi pemasangan.
  - **Konfirmasi.** Kami menghubungi Anda lewat WhatsApp untuk konfirmasi pesanan dan uang muka.
  - **Rakit.** Kami merakit dan menguji unit Anda di Yogyakarta. [H07]
  - **Terima & pasang.** Unit dikirim bersama panduan. [MENUNGGU estimasi waktu dan cara pelunasan]
- Formulir Google tertanam + tautan cadangan "Buka formulir di tab baru".
- Jika URL formulir belum diisi: tampilkan tombol **Chat WhatsApp** dengan pesan pre-order terisi, tanpa iframe.

### 4.5 Panduan `/panduan`
- H1: **Panduan JatayuGuard**
- Struktur bab (isi menunggu dokumen dari pemilik; JANGAN mengarang langkah teknis):
  1. Isi kotak
  2. Memasang di lemari atau vitrin
  3. Menyambungkan ke Wi-Fi
  4. Membaca layar dan bunyi buzzer (isi dari B06, B07: boleh ditulis sekarang)
  5. Dashboard web (isi dari F07, F10: boleh ditulis sekarang)
  6. Notifikasi Telegram
  7. Mengatur ambang per lemari (isi dari B05, F11: boleh ditulis sekarang)
  8. Perawatan dan pemecahan masalah
- Bab tanpa isi: tampil sebagai daftar isi saja dengan keterangan "Segera tersedia", tanpa halaman kosong.

---

## 5. Metadata

| Halaman | `title` | `description` |
|---|---|---|
| `/` | JatayuGuard: Pemantau Suhu, Kelembapan, dan UV Lemari Batik | Pantau suhu, kelembapan, dan ultraviolet lemari batik tiap 30 detik. Status aman, waspada, atau bahaya langsung ke Telegram. Pre-order Rp350.000. |
| `/produk` | Spesifikasi JatayuGuard dan Cara Kerja Batik Risk Index | Sensor SHT3x dan GUVA-S12SD, data tiap 30 detik, dikalibrasi di BBSPJIKKP. Lihat cara Batik Risk Index menghitung risiko kain. |
| `/institusi` | JatayuGuard untuk Museum dan Galeri Batik | Paket 10 unit Rp3.200.000 dengan pemasangan, penyetelan ambang, dan pelatihan petugas. Diuji di Museum Batik Yogyakarta. |
| `/pre-order` | Pre-order JatayuGuard | Pesan JatayuGuard dengan uang muka Rp150.000 per unit. Dirakit dan diuji di Yogyakarta. |
| `/panduan` | Panduan Pemakaian JatayuGuard | Cara memasang, membaca status, dan mengatur ambang JatayuGuard. |
