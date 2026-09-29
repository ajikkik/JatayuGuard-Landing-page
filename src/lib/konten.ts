/**
 * Seluruh naskah situs. Sumber: docs/rombak/KONTEN.md §4.
 * Setiap angka di sini punya ID fakta di KONTEN.md §1 (ditulis di komentar).
 * Jangan menambah angka tanpa ID, dan jangan menulis kalimat di JSX.
 */

import { AMBANG_BAWAAN, type Ambang } from "@/lib/risiko";

/* ---------------------------------------------------------------------------
   Data lapangan: tiga lemari Museum Batik Yogyakarta [L02-L04].
   BRI TIDAK ditulis di sini, dihitung oleh risiko.ts supaya selalu cocok
   dengan rumus (dan diuji di risiko.test.ts).
   UV hanya dilaporkan untuk Lemari Timur; null = tidak dilaporkan artikel.
   ------------------------------------------------------------------------ */
export type Lemari = {
  id: "barat" | "timur" | "utara";
  nama: string;
  pendek: string;
  baca: { suhu: number; rh: number; uv: number | null };
  ambang: Ambang;
};

export const LEMARI: readonly Lemari[] = [
  { id: "barat", nama: "Lemari Batik Barat", pendek: "Barat", baca: { suhu: 29.9, rh: 74.8, uv: null }, ambang: AMBANG_BAWAAN },
  { id: "timur", nama: "Lemari Batik Timur", pendek: "Timur", baca: { suhu: 30.4, rh: 58.5, uv: 0.46 }, ambang: AMBANG_BAWAAN },
  { id: "utara", nama: "Lemari Batik Utara", pendek: "Utara", baca: { suhu: 30.3, rh: 62.2, uv: null }, ambang: { ...AMBANG_BAWAAN, rh: 60 } },
];

/** Angka Indonesia: 29,9 bukan 29.9. */
export function desimal(n: number, digit = 1) {
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: digit,
    maximumFractionDigits: digit,
  }).format(n);
}

/* ------------------------------------------------------------------------ */

export const HERO = {
  judul: "Ketahui risiko lemari batik Anda sebelum kainnya rusak.",
  /* 19 kata [F01, F06, F08, B06] */
  sub: "JatayuGuard membaca suhu, kelembapan, dan ultraviolet tiap 30 detik, lalu mengirim status aman, waspada, atau bahaya ke Telegram Anda.",
  altFoto:
    "Unit JatayuGuard berbentuk gunungan cokelat dengan layar menyala, terpasang di tiang lemari kaca berisi kain batik",
  keteranganFoto: "Terpasang di Lemari Batik Barat, Museum Batik Yogyakarta.",
} as const;

export const BUKTI_RINGKAS = [
  { ikon: "museum", teks: "Diuji di Museum Batik Yogyakarta" }, // L01
  { ikon: "kalibrasi", teks: "Dikalibrasi di Lab BBSPJIKKP" }, // K01
  { ikon: "hki", teks: "Hak cipta program No. 001325340" }, // F12
  { ikon: "lokasi", teks: "Dirakit di Yogyakarta" }, // H07
] as const;

export const MASALAH = {
  angka: "88,1%", // P02
  kalimatAngka:
    "pemilik koleksi batik yang kami survei belum pernah mengukur suhu atau kelembapan ruang simpannya.",
  kalimatKedua: "44,1% pernah menemukan kainnya rusak.", // P02
  sumber: "Dari 59 penyimpan kain batik dalam survei 101 responden.",
  judul: "Kain batik rusak dari udara di dalam lemari.",
  penyebab: [
    {
      nama: "Kelembapan",
      teks: "Udara lembap yang bertahan lama mengundang jamur. Kelembapan yang naik turun membuat serat mengembang dan menyusut sampai lemah.",
    },
    {
      nama: "Suhu",
      teks: "Udara panas mempercepat reaksi kimia di serat dan zat warna.",
    },
    {
      nama: "Ultraviolet",
      /* B08 */
      teks: "UV memutus ikatan zat warna dan rantai selulosa. Soga, indigo, dan mengkudu yang sudah pudar tidak bisa kembali.",
    },
  ],
  penutup:
    "Termohigrometer biasa menampilkan angka dan menyerahkan tafsirnya kepada Anda. JatayuGuard menafsirkannya.",
} as const;

export const CARA_KERJA = {
  label: "Batik Risk Index",
  judul: "Tiga sensor, satu status yang langsung Anda pahami.",
  langkah: [
    {
      ikon: "pasang",
      nama: "Pasang",
      teks: "Tempel unit di dinding lemari atau vitrin, sambungkan adaptor 5 V. Dayanya di bawah 1 W.", // F05, F09
    },
    {
      ikon: "baca",
      nama: "Baca",
      teks: "SHT3x membaca suhu dan kelembapan, GUVA-S12SD membaca UV, tiap 30 detik.", // F02, F03, F06
    },
    {
      ikon: "nilai",
      nama: "Nilai",
      teks: "JatayuGuard menghitung Batik Risk Index 0-100 dari ambang yang Anda atur per lemari.", // B01, F11
    },
    {
      ikon: "kabari",
      nama: "Kabari",
      teks: "Layar dan buzzer di lemari, dashboard web, dan pesan Telegram saat status bukan aman.", // F07, F08, B07
    },
  ],
} as const;

export const DEMO = {
  judul: "Coba hitung sendiri",
  keterangan:
    "Geser suhu, kelembapan, dan UV. Atau muat data asli dari tiga lemari Museum Batik Yogyakarta.",
  labelPreset: "Data asli",
  status: {
    aman: {
      label: "AMAN",
      teks: "Kondisi lemari dalam batas.",
      buzzer: "Buzzer diam.",
    },
    waspada: {
      label: "WASPADA",
      teks: "Ada faktor yang mendekati atau melewati ambang.",
      buzzer: "Buzzer berbunyi 4 nada pendek, Telegram mengirim peringatan.",
    },
    bahaya: {
      label: "BAHAYA",
      teks: "Beberapa faktor melewati ambang. Periksa lemari sekarang.",
      buzzer: "Buzzer berbunyi panjang, Telegram mengirim peringatan.",
    },
  },
  /* Bab 12 buku panduan: "Saat peringatan muncul" [G12]. */
  saran: {
    rh: "Periksa rembesan dan kebocoran, perbaiki sirkulasi, pakai silica gel dan ganti berkala. Jangan simpan kain lembap.",
    suhu: "Singkirkan sumber panas: lampu, elektronik, sinar matahari langsung. Perbaiki sirkulasi.",
    uv: "Cari asal cahaya. Tutup celah, pasang tirai tebal atau film UV, ganti neon ke LED.",
  },
  namaFaktor: { suhu: "Suhu", rh: "Kelembapan", uv: "UV" },
} as const;

export const LAPANGAN = {
  label: "Uji lapangan",
  judul: "Diuji di tiga lemari Museum Batik Yogyakarta.",
  /* L05 */
  isi: "Tiap lemari mendapat ambangnya sendiri. Selisih kelembapan antarlemari mencapai 16,3 poin, jadi satu ambang untuk semua ruang tidak cukup.",
  kalibrasi: {
    judul: "Dikalibrasi di laboratorium.",
    angka: "0,20°C", // K04
    angkaKeterangan: "koreksi suhu terbesar",
    /* K01, K04 */
    isi: "Laboratorium Kalibrasi BBSPJIKKP membandingkan satu unit JatayuGuard dengan termometer dan higrometer standar pada 16-17 September 2026. Setelah koreksi, status ketiga lemari tetap sama.",
    sertifikat: "Sertifikat No. 1108/LABKAL/IX/2026",
  },
} as const;

export const PERANGKAT = {
  judul: "Gunungan di pintu lemari.",
  /* F05, F09, P04 */
  isi: "Gunungan wayang menandai pembuka dan penjaga lakon. Kami mencetaknya dari PLA berbahan nabati dan menanam layar LCD di dadanya, supaya petugas bisa membaca kondisi lemari tanpa membuka ponsel. Responden menilai relevansi budaya casing ini 4,24 dari 5.",
  altFoto:
    "Unit JatayuGuard di atas meja berlapis kain bermotif bunga, casing cokelat dengan ukiran putih dan layar LCD biru",
  spek: [
    { ikon: "rh", nama: "Suhu & kelembapan", teks: "SHT3x, galat ±0,2°C dan ±2%" }, // F02
    { ikon: "uv", nama: "Ultraviolet", teks: "GUVA-S12SD, 280-380 nm" }, // F03
    { ikon: "wifi", nama: "Wi-Fi", teks: "Kirim data tiap 30 detik" }, // F04, F06
    { ikon: "layar", nama: "Tanda di lemari", teks: "Layar LCD 16×2 dan buzzer tiga pola" }, // F05, B07, G17
    { ikon: "daya", nama: "Hemat daya", teks: "Adaptor 5 V, di bawah 1 W" }, // F05, F09
    { ikon: "jauh", nama: "Dari jauh", teks: "Dashboard web dan Telegram" }, // F07, F08
  ],
} as const;

export const PEMBELI = {
  judul: "Tiga pembeli pertama.",
  kutipan: "Keren dan solutif.", // P07, satu-satunya kutipan langsung
  kutipanOleh: "Edukator & creative designer, Museum Batik Yogyakarta",
  kutipanLanjut:
    "Museum mendukung pemakaiannya karena alarmnya membantu pengelola menjaga aset batik.",
  /* Parafrase dari artikel, sengaja tanpa tanda kutip (PRD Q5). */
  lainnya: [
    {
      oleh: "Seorang pecinta batik",
      teks: "Menilai desain gunungannya estetik dan harganya terjangkau untuk merawat koleksi.",
    },
    {
      oleh: "Pemilik UMKM batik",
      teks: "Lebih tenang karena suhu, kelembapan, dan UV ruang simpannya terpantau kapan saja.",
    },
  ],
  survei: [
    { angka: "4,27", satuan: "dari 5", teks: "skor kemanfaatan dari 101 responden" }, // P01, P04
    { angka: "81,2%", satuan: "", teks: "penjawab bersedia atau mungkin membeli di Rp350.000" }, // P05
  ],
} as const;

export const HARGA_TEKS = {
  judul: "Satu unit untuk satu lemari.",
  satuan: {
    nama: "Satuan",
    untuk: "Untuk kolektor, UMKM, dan toko batik.",
    satuanHarga: "per unit",
    isi: [
      "Unit siap pasang dan adaptor 5 V", // H01, G02
      "Akun dashboard web dan notifikasi Telegram, tanpa biaya langganan di tahun pertama", // H01, O01
      "Garansi dan maintenance gratis 3 bulan pertama", // H09
      "Dukungan lewat WhatsApp", // H06
    ],
  },
  paket: {
    nama: "Institusi",
    untuk: "Untuk museum dan galeri.",
    isi: [
      "Semua isi paket Satuan",
      "Pengantaran dan pemasangan di lemari atau vitrin",
      "Penyetelan ambang dan pendaftaran akun",
      "Pelatihan petugas koleksi",
    ], // H02, H05, G16
    wilayah: "Pengantaran, pemasangan, dan pelatihan di wilayah DIY.",
  },
  catatanDp: "Pre-order cukup dengan uang muka", // H03
  catatanUjiCoba: "Tiga institusi pertama bisa mencoba gratis selama 30 hari.", // H04
  jangkar: "Harga satu unit setara 7-35% harga selembar batik tulis premium.", // P09
} as const;

export const TANYA = {
  judul: "Yang sering ditanyakan.",
  ajakan: "Pertanyaan Anda belum ada di sini?",
  /* `pesan: true` = ikut tampil di halaman /pre-order. */
  daftar: [
    {
      t: "Apakah butuh Wi-Fi?",
      j: "Untuk dashboard dan Telegram, ya: Wi-Fi 2,4 GHz. Wi-Fi 5 GHz tidak didukung. Tanpa Wi-Fi, alat tetap mengukur, menghitung risiko, dan membunyikan alarm.", // F04, G02
      pesan: true,
    },
    {
      t: "Bagaimana kalau internet putus?",
      j: "Alat masuk Mode Mandiri: tetap mengukur dan membunyikan alarm, dengan tanda * di layar. Dashboard menandai alat yang tidak mengirim data lebih dari 10 menit, jadi koneksi putus tidak terbaca sebagai aman.", // F10, G08, G17
      pesan: false,
    },
    {
      t: "Bisakah ambangnya diubah?",
      j: "Bisa, per perangkat, lewat menu Konfigurasi di dashboard. Lemari berisi kain yang lebih rentan bisa memakai ambang kelembapan lebih ketat, seperti Lemari Batik Utara yang memakai 60%.", // F11, L04, G10
      pesan: false,
    },
    {
      t: "Seberapa akurat?",
      j: "Satu unit sudah dikalibrasi di BBSPJIKKP dengan koreksi suhu terbesar 0,20°C. JatayuGuard cocok untuk memantau dan memberi peringatan. Untuk pengukuran resmi, pakai alat ukur laboratorium terakreditasi.", // K01, K04, K05
      pesan: false,
    },
    {
      t: "Apakah JatayuGuard mengatur kelembapan?",
      j: "Tidak. JatayuGuard memantau dan memberi peringatan, tidak menyalakan pendingin atau pengering udara. Tindakan pengendalian tetap di tangan Anda.", // G15
      pesan: false,
    },
    {
      t: "Satu unit untuk berapa lemari?",
      j: "Satu unit untuk satu lemari atau ruang, karena kondisinya bisa berbeda jauh. Di Museum Batik Yogyakarta, selisih kelembapan antarlemari mencapai 16,3 poin. Banyak unit bisa dipantau dari satu akun.", // L05, G15
      pesan: false,
    },
    {
      t: "Ada garansi?",
      j: "Ada. Garansi dan maintenance gratis 3 bulan sejak pembelian, mencakup kerusakan komponen dan penggantian sensor dalam pemakaian wajar. Garansi gugur bila alat dibongkar sendiri, terkena cairan, terjatuh, atau memakai adaptor yang tidak sesuai.", // H09, G16
      pesan: true,
    },
    {
      t: "Bisa dikirim ke luar Yogyakarta?",
      j: "Bisa, lewat ekspedisi. Ongkirnya ditagih bersama pelunasan. Anda juga bisa mengambil sendiri. Pengantaran, pemasangan, dan pelatihan di lokasi khusus wilayah DIY.", // O03, H05
      pesan: true,
    },
    {
      t: "Kapan unit pre-order siap?",
      j: "Sekitar 7 hari setelah uang muka terkonfirmasi. Bila produksi terlambat, kami mengabari Anda lewat WhatsApp.", // O02
      pesan: true,
    },
  ],
} as const;

export const PENUTUP = {
  judul: "Mulai dari satu lemari.",
} as const;

/* ---------------------------------------------------------------------------
   Halaman /produk
   ------------------------------------------------------------------------ */
export const PRODUK = {
  judul: "Spesifikasi dan cara kerja JatayuGuard",
  pengantar:
    "Isi perangkat, cara BRI menghitung risiko, hasil kalibrasi, dan batas kemampuannya, sebelum Anda membeli.",
  isi: {
    judul: "Isi perangkat",
    kluster: [
      {
        nama: "Sensor",
        butir: [
          ["Suhu & kelembapan", "SHT3x (I2C), galat lembar data ±0,2°C dan ±2%"], // F02
          ["Ultraviolet", "GUVA-S12SD, peka 280-380 nm, tidak terpengaruh cahaya tampak"], // F03
        ],
      },
      {
        nama: "Pemroses & koneksi",
        butir: [
          ["Mikrokontroler", "ESP8266 Wemos D1 Mini, Wi-Fi 2,4 GHz"], // F04
          ["Kirim data", "Ke basis data cloud tiap 30 detik"], // F06
          ["Notifikasi", "Telegram, saat status bukan aman"], // F08
          ["Tanpa internet", "Tetap mengukur dan membunyikan alarm (Mode Mandiri)"], // G17
        ],
      },
      {
        nama: "Tampilan & daya",
        butir: [
          ["Di lemari", "Layar LCD 16×2 dan buzzer"], // F05, G17
          ["Casing", "Gunungan cetak 3D, PLA berbahan nabati"], // F05, F09
          ["Daya", "Adaptor 5 V, di bawah 1 W"], // F05, F09
        ],
      },
    ],
    altPerakitan: "Tangan merakit papan sirkuit JatayuGuard dengan solder, sensor tergeletak di samping papan",
    keteranganPerakitan: "Setiap unit dirakit dan diuji di Yogyakarta.",
  },
  bri: {
    judul: "Cara BRI menghitung",
    isi: "Batik Risk Index menjumlahkan tiga skor. Tiap skor bernilai nol, sebagian, atau penuh, tergantung jarak bacaan ke ambang lemari.", // B01
    tabel: [
      { faktor: "Suhu", bobot: 30, aturan: ["30 jika di atas ambang", "15 jika sampai 2°C di bawah ambang", "0 jika lebih rendah lagi"] }, // B02
      { faktor: "Kelembapan", bobot: 35, aturan: ["35 jika di atas ambang", "18 jika sampai 5 poin di bawah ambang", "0 jika lebih rendah lagi"] }, // B03
      { faktor: "Ultraviolet", bobot: 35, aturan: ["35 jika mencapai ambang", "18 jika mencapai separuh ambang", "0 jika di bawah separuh ambang"] }, // B04
    ],
    ambang: "Ambang bawaan: suhu 30°C, kelembapan 70%, indeks UV 2,0. Nilai ini disesuaikan dengan iklim Yogyakarta dan bisa diubah per perangkat.", // B05, F11
    zona: [
      { status: "aman", rentang: "0-34", buzzer: "Buzzer diam" },
      { status: "waspada", rentang: "35-69", buzzer: "4 nada pendek" },
      { status: "bahaya", rentang: "70-100", buzzer: "Nada panjang" },
    ], // B06, B07
    alasanUv:
      "UV berbobot setara kelembapan karena warna yang pudar akibat UV tidak bisa dipulihkan, sedangkan suhu mempercepat reaksi.", // B08
  },
  jarakJauh: {
    judul: "Dashboard dan Telegram",
    dashboard:
      "Dashboard web menampilkan suhu, kelembapan, UV, ambang, dan status tiap lemari. Alat yang berhenti mengirim data langsung ditandai.", // F07, F10
    altDashboard:
      "Tangkapan layar dashboard JatayuGuard: peringatan tiga alat berhenti mengirim data dan kartu bacaan Lemari Batik Barat, Timur, dan Utara",
    telegram:
      "Saat status bukan aman, Telegram mengirim nama lemari, bacaan, ambang, nilai BRI, dan statusnya. Contoh ini peringatan waspada bernilai 48 dari Lemari Batik Timur.", // F08, L06
    altTelegram:
      "Pesan Telegram PERINGATAN WASPADA: Lemari Batik Timur, suhu 30,6°C, kelembapan 69,1%, UV 0,00, Risk Index 48",
  },
  kalibrasi: {
    judul: "Hasil kalibrasi",
    isi: "Laboratorium Kalibrasi BBSPJIKKP mengalibrasi satu unit pada 16-17 September 2026 di climatic chamber, mengikuti DKD-R 5-8.", // K01
    suhu: [
      ["15,5°C", "−0,10°C"],
      ["25,2°C", "+0,20°C"],
      ["35,2°C", "+0,20°C"],
    ], // K02
    ketidakpastianSuhu: "Ketidakpastian 0,28°C",
    rh: [
      ["33%", "−4,3%"],
      ["51%", "−2,4%"],
      ["68%", "+0,6%"],
    ], // K03
    ketidakpastianRh: "Ketidakpastian 1,8% pada 23°C",
    catatan: "Tingkat kepercayaan 95% (k = 2), standar tertelusur ke Sistem Satuan Internasional.", // K03
    sertifikat: "Sertifikat No. 1108/LABKAL/IX/2026",
  },
  banding: {
    judul: "Dibanding alat lain",
    kolom: ["Termohigrometer digital", "Sensor rumah pintar Wi-Fi", "UV meter genggam", "JatayuGuard"],
    baris: [
      { fitur: "Suhu & kelembapan", nilai: ["ya", "ya", "tidak", "ya"] },
      { fitur: "Ultraviolet", nilai: ["tidak", "tidak", "saat diukur", "tiap 30 detik"] },
      { fitur: "Rekaman jarak jauh", nilai: ["tidak", "ya", "tidak", "ya"] },
      { fitur: "Ambang untuk kain batik", nilai: ["tidak", "tidak", "tidak", "ya"] },
      { fitur: "Status risiko per lemari", nilai: ["tidak", "tidak", "tidak", "ya"] },
    ],
  },
  batas: {
    judul: "Batas yang perlu Anda tahu",
    daftar: [
      "Belum ada ambang bawah kelembapan. Kami sedang mengembangkannya, bersama uji enam bulan di ruang koleksi mitra.", // F13
      "Mendeteksi kebocoran UV, bukan menilai kepatuhan standar museum yang butuh spektroradiometer terkalibrasi. Tidak mengukur cahaya tampak (lux).", // G15
      "Butuh listrik terus-menerus (tanpa baterai) dan Wi-Fi 2,4 GHz untuk data jarak jauh.", // G15, F04
      "Tidak tahan air. Hanya untuk dalam ruangan.", // G15
      "JatayuGuard alat pemantau. Untuk pengukuran resmi, pakai alat ukur laboratorium terakreditasi.", // K05
    ],
  },
  pembuat: {
    judul: "Pembuat",
    isi: "JatayuGuard dirancang oleh Muhammad Habibi dan Jatayu Aji Kusuma, SMK Negeri 2 Yogyakarta. Program komputernya tercatat di Kementerian Hukum dengan Surat Pencatatan Ciptaan No. 001325340.", // T01, F12
  },
} as const;

/* ---------------------------------------------------------------------------
   Halaman /institusi
   ------------------------------------------------------------------------ */
export const INSTITUSI = {
  judul: "JatayuGuard untuk museum, galeri, dan toko batik",
  pengantar:
    "Pantau semua lemari dan vitrin koleksi dari satu dashboard, dengan ambang yang kami setel bersama petugas Anda.",
  alur: {
    judul: "Alurnya",
    langkah: [
      { nama: "Demo", teks: "Kami menunjukkan cara kerja unit di lokasi Anda." },
      { nama: "Uji coba", teks: "Tiga institusi pertama memakai unit gratis selama 30 hari." }, // H04
      { nama: "Pasang", teks: "Kami mengantar dan memasang unit, menyetel ambang per lemari, dan mendaftarkan akun." }, // H05, G16
      { nama: "Latih", teks: "Kami melatih petugas koleksi membaca status, dashboard, dan notifikasi." }, // H05, G16
    ],
  },
  studi: {
    judul: "Studi kasus: Museum Batik Yogyakarta",
    isi: "Kami memasang satu unit di tiap lemari penyimpanan kain batik di ruang koleksi museum. Setelah uji coba, museum membeli JatayuGuard.", // L01, P06
    altPemasangan: "Anggota tim memasang unit JatayuGuard di pintu lemari koleksi berisi kain batik",
    rekaman:
      "Rekaman satu jam di ruang uji: kelembapan bertahan di kisaran 58%, rata-rata 58,6%.", // L07
    altRekaman: "Grafik kelembapan satu jam, garis stabil sekitar 58% di bawah garis batas 70%",
    standar:
      "Suhu 29,9-30,4°C di ketiga lemari melampaui acuan ISO 139 dan SNI 03-6572-2001. Kelembapan 74,8% di Lemari Batik Barat melampaui ISO 139, Kepmenkes 1405/2002, dan pedoman IIC/ICOM-CC.", // L08
  },
  dokumen: {
    judul: "Dokumen untuk pengadaan",
    daftar: [
      "Sertifikat kalibrasi No. 1108/LABKAL/IX/2026, BBSPJIKKP", // K01
      "Surat Pencatatan Ciptaan No. 001325340, Kementerian Hukum", // F12
      "Lembar spesifikasi perangkat",
    ],
    cara: "Minta salinannya lewat formulir di bawah.",
  },
  formulir: {
    judul: "Minta penawaran",
    isi: "Ceritakan jumlah lemari dan lokasinya. Kami membalas lewat email dalam 1×24 jam.",
  },
} as const;

/* ---------------------------------------------------------------------------
   Halaman /pre-order
   ------------------------------------------------------------------------ */
export const PREORDER = {
  judul: "Pre-order JatayuGuard",
  pengantar: "Amankan unit Anda dengan uang muka", // H03
  /* Mengikuti alur Google Form pre-order [O02-O05]. */
  alur: [
    { nama: "Transfer uang muka", teks: "Rp150.000 per unit, atau Rp1.500.000 per paket institusi. Nomor rekening tertera di formulir." },
    { nama: "Isi formulir", teks: "Data pemesan, paket, jumlah, cara pengiriman, dan rincian transfer." },
    { nama: "Kirim bukti", teks: "Kirim foto bukti transfer ke WhatsApp kami dengan menyebut nama pemesan." },
    { nama: "Terima unit", teks: "Unit siap sekitar 7 hari setelah uang muka terkonfirmasi. Lunasi sisanya saat unit siap dikirim atau dipasang." },
  ],
  formJudul: "Formulir pre-order",
  formTabBaru: "Buka formulir di tab baru",
  tanpaForm:
    "Formulir daring sedang kami siapkan. Sementara itu, kirim pesanan Anda lewat WhatsApp dan kami bantu sampai selesai.",
  ctaTanpaForm: "Pre-order lewat WhatsApp",
  kirimBukti: "Sudah transfer? Kirim bukti lewat WhatsApp.",
  ketentuan: {
    judul: "Ketentuan singkat",
    daftar: [
      "Pesanan diproses setelah uang muka diterima dan dikonfirmasi tim kami.",
      "Uang muka tidak dapat dikembalikan bila pembeli membatalkan pesanan.",
      "Pesanan yang belum dilunasi 3×24 jam setelah pemberitahuan unit siap dianggap batal dan uang muka hangus.",
      "Pengiriman: diantar dan dipasang tim (khusus DIY), ekspedisi dengan ongkir ditagih saat pelunasan, atau ambil sendiri.",
    ], // O04, O05, O03
    lengkap: "Ketentuan lengkap ada di bagian akhir formulir.",
  },
} as const;

/* ---------------------------------------------------------------------------
   Halaman /panduan
   Bab tanpa sumber = belum ada isi. JANGAN mengarang langkah teknis.
   ------------------------------------------------------------------------ */
export type BlokPanduan =
  | { jenis: "teks"; teks: string }
  | { jenis: "catatan"; teks: string }
  | { jenis: "langkah"; judul?: string; daftar: readonly string[] }
  | { jenis: "daftar"; judul?: string; daftar: readonly string[] }
  /* Pasangan istilah-penjelasan. `mono` untuk kolom kiri berupa kode/teks layar. */
  | { jenis: "tabel"; judul?: string; mono?: boolean; baris: readonly (readonly [string, string])[] };

export type BabPanduan = { id: string; judul: string; blok: readonly BlokPanduan[] };

/**
 * Isi Buku Panduan JatayuGuard (PDF 28 halaman, 17 bab) [G01-G17].
 * Istilah diseragamkan dengan situs (dashboard, email). Satu perbedaan
 * disengaja: ambang UV bawaan ditulis 2,0 mengikuti artikel (keputusan
 * pemilik, 29 Sep 2026), sementara PDF versi B7 masih menulis 1,0.
 */
export const BAB_PANDUAN: readonly BabPanduan[] = [
  {
    id: "mengenal",
    judul: "Mengenal JatayuGuard",
    blok: [
      { jenis: "teks", teks: "Pemantau IoT khusus ruang simpan batik: lemari koleksi, vitrin pameran, gudang, atau ruang arsip tekstil. JatayuGuard mengukur tiga hal terus-menerus:" },
      {
        jenis: "tabel",
        baris: [
          ["Suhu ruangan", "Suhu tinggi mempercepat reaksi kimia yang merusak serat dan warna kain."],
          ["Kelembapan (RH)", "Lembap yang lama mengundang jamur; naik-turun membuat serat melemah."],
          ["Sinar ultraviolet (UV)", "Memutus zat warna alami seperti soga, indigo, dan mengkudu. Kerusakannya tidak bisa dipulihkan."],
        ],
      },
      { jenis: "teks", teks: "Ketiganya diolah jadi satu status, Batik Risk Index: AMAN, WASPADA, atau BAHAYA. Saat risiko naik, alarm berbunyi dan Telegram Anda diberi tahu." },
    ],
  },
  {
    id: "isi-kemasan",
    judul: "Isi kemasan dan persiapan",
    blok: [
      {
        jenis: "daftar",
        judul: "Isi kemasan",
        daftar: [
          "1 unit JatayuGuard, casing gunungan cetak 3D berisi seluruh komponen",
          "1 adaptor 5 V",
          "Kartu panduan ringkas ber-QR ke panduan lengkap dan dashboard",
        ],
      },
      {
        jenis: "daftar",
        judul: "Yang Anda perlukan",
        daftar: [
          "Colokan listrik USB 5 V. Alat tidak berbaterai dan harus tetap tercolok.",
          "Wi-Fi 2,4 GHz dan kata sandinya. Wi-Fi 5 GHz tidak didukung.",
          "HP atau komputer dengan peramban.",
          "Alamat email aktif, untuk undangan akun.",
          "Aplikasi Telegram, untuk peringatan.",
        ],
      },
      {
        jenis: "tabel",
        judul: "Alamat penting",
        mono: true,
        baris: [
          ["jatayuguard.vercel.app", "Dashboard web"],
          ["@JatayuGuard_Bot", "Bot notifikasi Telegram"],
        ],
      },
      { jenis: "catatan", teks: "Tanpa Wi-Fi pun, alat tetap mengukur, menghitung risiko, dan membunyikan alarm. Yang tidak tersedia hanya dashboard dan notifikasi." },
    ],
  },
  {
    id: "pasang",
    judul: "Memasang alat",
    blok: [
      {
        jenis: "daftar",
        judul: "Letakkan",
        daftar: [
          "Di dalam lemari atau vitrin, sejajar posisi kain.",
          "Menghadap arah cahaya yang mungkin masuk: jendela, celah pintu, lampu.",
          "Di permukaan stabil yang masih terjangkau Wi-Fi.",
        ],
      },
      {
        jenis: "daftar",
        judul: "Hindari",
        daftar: [
          "Menempel kain, atau dekat sumber panas dan pendingin ruangan.",
          "Tertimbun tumpukan kain sehingga udara tidak mengalir.",
          "Tempat basah. Alat tidak tahan air.",
        ],
      },
    ],
  },
  {
    id: "wifi",
    judul: "Menyambungkan ke Wi-Fi",
    blok: [
      { jenis: "teks", teks: "Cukup sekali di awal. Berikutnya alat menyambung sendiri." },
      {
        jenis: "langkah",
        daftar: [
          "Colokkan kabel USB. Layar menyala menampilkan JatayuGuard IoT.",
          "Di HP, buka daftar Wi-Fi lalu sambungkan ke JatayuGuard-AP (tanpa kata sandi).",
          "Halaman konfigurasi terbuka sendiri. Bila tidak, buka peramban ke 192.168.4.1.",
          "Catat Kode Klaim enam angka yang tampil di halaman itu.",
          "Isi ID Alat sesuai lokasi, contoh GUDANG_A. Pakai huruf, angka, dan garis bawah, tanpa spasi, maksimal 20 karakter.",
          "Pilih jaringan Wi-Fi Anda, masukkan kata sandinya, lalu simpan.",
          "Tunggu hingga layar menampilkan WiFi Connected! dan lampu indikator menyala tetap.",
        ],
      },
      { jenis: "catatan", teks: "Portal hanya aktif 3 menit. Bila terlewat, cabut lalu colokkan kembali dayanya. Lupa mencatat Kode Klaim? Kode ini juga tampil di layar setiap kali alat dinyalakan." },
    ],
  },
  {
    id: "akun",
    judul: "Membuat akun dan mengklaim alat",
    blok: [
      { jenis: "teks", teks: "Akun tidak didaftarkan sendiri. Tim kami mengundang Anda lewat email, dan kata sandinya Anda buat sendiri. Berikutnya cukup masuk lewat jatayuguard.vercel.app." },
      {
        jenis: "langkah",
        judul: "Buat akun",
        daftar: [
          "Buka email undangan dari JatayuGuard. Periksa juga folder Spam dan Promosi.",
          "Tekan tautan di dalamnya. Halaman Buat Kata Sandi terbuka.",
          "Isi kata sandi (minimal 6 karakter) dan konfirmasinya, lalu tekan Buat akun.",
        ],
      },
      { jenis: "catatan", teks: "Tautan undangan sekali pakai dan berbatas waktu. Kedaluwarsa? Hubungi kami untuk undangan baru. Lupa kata sandi? Pakai tautan atur ulang di halaman Masuk." },
      { jenis: "teks", teks: "Mengklaim berarti menyatakan Anda penanggung jawab alat. Alat yang belum diklaim tetap merekam data, tetapi peringatannya tidak dikirim ke siapa pun." },
      {
        jenis: "langkah",
        judul: "Klaim alat",
        daftar: [
          "Di dashboard, buka menu Profil.",
          "Pada bagian Klaim alat, isi ID Alat dan Kode klaim enam angka.",
          "Tekan Klaim alat.",
        ],
      },
      { jenis: "catatan", teks: "Kode klaim hanya terbaca dari layar alat atau portal Wi-Fi yang berjangkauan beberapa meter, jadi alat Anda tidak bisa diambil alih dari jauh." },
    ],
  },
  {
    id: "telegram",
    judul: "Mengaktifkan Telegram",
    blok: [
      {
        jenis: "langkah",
        daftar: [
          "Buka @JatayuGuard_Bot di Telegram.",
          "Kirim /start. Bot membalas dengan Chat ID Anda. Ketuk angkanya untuk menyalin.",
          "Di halaman Profil, tempel di kolom Chat ID Telegram, beri nama penanda bila perlu, lalu tekan Tambah chat ID.",
          "Tekan Uji untuk memastikan pesan benar-benar sampai.",
        ],
      },
      { jenis: "teks", teks: "Tujuan boleh lebih dari satu, misalnya petugas koleksi dan grup pengelola. Untuk grup: masukkan bot ke grup, lalu kirim /start di sana." },
      { jenis: "catatan", teks: "Selama daftar tujuan kosong, tidak ada peringatan terkirim. Alarm hanya terdengar di lokasi." },
    ],
  },
  {
    id: "status",
    judul: "Arti status risiko",
    blok: [
      {
        jenis: "tabel",
        baris: [
          ["AMAN (BRI 0-34)", "Alat diam. Tidak ada bunyi, tidak ada notifikasi."],
          ["WASPADA (BRI 35-69)", "Buzzer berbunyi pendek berulang: nada rendah, empat kali lalu jeda. Notifikasi terkirim ke Telegram."],
          ["BAHAYA (BRI 70-100)", "Buzzer berbunyi panjang bernada tinggi, berulang. Notifikasi terkirim ke Telegram."],
        ],
      },
      { jenis: "teks", teks: "Batik Risk Index bernilai 0-100. Makin tinggi, makin besar risikonya. Nilainya jumlah tiga sumbangan: suhu paling banyak 30 poin, kelembapan 35, dan UV 35. Kelembapan dan UV berbobot lebih besar karena kerusakannya langsung dan menumpuk; suhu terutama mempercepat." },
      { jenis: "catatan", teks: "Angka UV berskala 0-11. Ruang tertutup yang sehat mendekati nol. Bertahan di atas 1,0 berarti ada sumber UV nyata: celah matahari atau lampu neon tanpa filter." },
    ],
  },
  {
    id: "layar",
    judul: "Membaca layar alat",
    blok: [
      { jenis: "teks", teks: "Contoh tampilan layar: S:27.4C H:63% UV:0.08 AMAN" },
      {
        jenis: "tabel",
        mono: true,
        baris: [
          ["S", "Suhu, °C"],
          ["H", "Kelembapan, %"],
          ["UV", "Indeks UV, 0-11"],
          ["AMAN", "Status risiko"],
          ["*", "Tanda di kanan bawah: Mode Mandiri. Alat tetap mengukur dan membunyikan alarm, tetapi data sedang tidak terkirim ke server."],
        ],
      },
      {
        jenis: "tabel",
        judul: "Pesan di layar",
        mono: true,
        baris: [
          ["JatayuGuard IoT", "Alat sedang menyala."],
          ["Kode Klaim:", "Diikuti 6 angka untuk mengklaim alat."],
          ["Sync ke server...", "Mendaftar ke server."],
          ["WiFi Connected!", "Tersambung ke internet."],
          ["Sensor SHT error", "Sensor tidak terbaca. Lihat bab Mengatasi masalah."],
          ["Lanjut offline", "Wi-Fi tidak terjangkau; pemantauan tetap jalan."],
          ["Restart 1/3", "Pemulihan otomatis. Normal."],
          ["Mode Mandiri", "Server tidak merespons; alat fokus pada pemantauan lokal."],
          ["Reset WiFi", "Wi-Fi dihapus atas perintah bot."],
        ],
      },
    ],
  },
  {
    id: "dashboard",
    judul: "Dashboard web",
    blok: [
      { jenis: "teks", teks: "Halaman Ruang Pemantauan menampilkan semua alat: suhu, kelembapan, UV, status, dan waktu pembaruan. Angka berubah sendiri. Alat yang berhenti mengirim data ditandai khusus, jadi koneksi putus tidak terbaca sebagai aman." },
      {
        jenis: "tabel",
        judul: "Tekan kartu alat untuk membuka",
        baris: [
          ["Konfigurasi", "Nama tampilan dan tiga ambang batas"],
          ["Rentang", "24 jam atau 7 hari"],
          ["Tren", "Grafik dengan garis ambang. Lihat pola, misalnya lembap naik tiap sore."],
          ["Riwayat kejadian", "Kapan saja status berubah"],
          ["Riwayat pembacaan", "Tabel data mentah"],
        ],
      },
      { jenis: "teks", teks: "Ada juga rata-rata per rentang, tampilan Kartu atau Baris, dan Unduh CSV untuk Excel atau Google Sheets." },
    ],
  },
  {
    id: "ambang",
    judul: "Mengubah ambang batas",
    blok: [
      { jenis: "teks", teks: "Ambang bawaan: suhu 30 °C, kelembapan 70%, UV 2,0. Nama tampilan, misalnya “Vitrin Batik Tulis Lantai 2”, juga diubah di sini." },
      {
        jenis: "langkah",
        daftar: [
          "Buka kartu alat, masuk ke Konfigurasi.",
          "Ubah Batas suhu, Batas kelembapan, dan/atau Batas UV Index.",
          "Tekan Simpan perubahan.",
          "Agar langsung berlaku, matikan lalu hidupkan kembali daya alat.",
        ],
      },
      {
        jenis: "daftar",
        judul: "Anjuran",
        daftar: [
          "Jangan naikkan ambang karena alarm sering berbunyi. Biasanya ruangannya yang perlu diperbaiki.",
          "Ruang ber-AC yang stabil: ambang kelembapan boleh diturunkan.",
          "Ambang UV tetap 2,0 atau lebih rendah.",
        ],
      },
    ],
  },
  {
    id: "bot",
    judul: "Perintah bot Telegram",
    blok: [
      {
        jenis: "tabel",
        mono: true,
        baris: [
          ["/start", "Sambutan, Chat ID, daftar perintah"],
          ["/status", "Ringkasan semua alat"],
          ["/status GUDANG_A", "Rincian satu alat"],
          ["/listdevice", "Daftar alat terdaftar"],
          ["/offline", "Alat yang tidak mengirim data"],
          ["/resetwifi <id>", "Hapus Wi-Fi alat dari jauh"],
          ["/batalreset <id>", "Batalkan reset yang belum jalan"],
        ],
      },
      { jenis: "teks", teks: "Selain /start, perintah hanya berlaku dari chat yang terdaftar di akun Anda. Ambang diatur lewat dashboard, bukan bot." },
      { jenis: "catatan", teks: "/resetwifi berguna saat ganti router dan alat berada jauh. Bot meminta konfirmasi dulu. Hanya Wi-Fi yang terhapus; ID Alat dan ambang tetap utuh." },
    ],
  },
  {
    id: "peringatan",
    judul: "Saat peringatan muncul",
    blok: [
      {
        jenis: "tabel",
        baris: [
          ["Kelembapan tinggi", "Periksa rembesan dan kebocoran, perbaiki sirkulasi, pakai silica gel dan ganti berkala. Jangan simpan kain lembap."],
          ["Suhu tinggi", "Singkirkan sumber panas: lampu, elektronik, sinar matahari langsung. Perbaiki sirkulasi."],
          ["Ultraviolet", "Cari asal cahaya. Tutup celah, pasang tirai tebal atau film UV, ganti neon ke LED."],
          ["Alat offline", "Tidak ada data lebih dari 10 menit. Lihat bab Mengatasi masalah."],
        ],
      },
      { jenis: "teks", teks: "Beberapa jam setelah ditangani, cek grafik tren untuk memastikan kondisi benar-benar membaik." },
    ],
  },
  {
    id: "perawatan",
    judul: "Perawatan",
    blok: [
      {
        jenis: "tabel",
        baris: [
          ["Mingguan", "Lihat dashboard sekilas, pastikan semua alat masih mengirim data."],
          ["Bulanan", "Bersihkan debu dengan kuas lembut atau kain kering; pastikan lubang sensor bersih. Unduh CSV sebagai arsip."],
          ["Tiga bulan", "Kirim pesan Uji dari halaman Profil untuk memastikan notifikasi masih berfungsi."],
        ],
      },
      {
        jenis: "daftar",
        judul: "Jangan",
        daftar: [
          "Membongkar casing (garansi gugur).",
          "Membersihkan dengan cairan atau semprotan.",
          "Menaruh alat di tempat yang bisa basah.",
        ],
      },
    ],
  },
  {
    id: "masalah",
    judul: "Mengatasi masalah",
    blok: [
      {
        jenis: "tabel",
        judul: "Alat dan layar",
        baris: [
          ["Layar tidak menyala", "Periksa kedua ujung kabel. Coba adaptor lain; adaptor lemah sering jadi penyebab."],
          ["Sensor SHT error", "Cabut daya, tunggu 10 detik, colokkan lagi. Tetap muncul? Hubungi kami, jangan dibongkar. Selama pesan ini ada, angka suhu dan kelembapan tidak bisa dipercaya."],
          ["Tanda * di layar", "Mode Mandiri. Periksa Wi-Fi, nyalakan ulang router bila perlu, lalu cabut-colok daya alat setelah jaringan pulih."],
          ["Restart 1/3", "Normal. Alat sedang memulihkan diri, tidak perlu tindakan."],
        ],
      },
      {
        jenis: "tabel",
        judul: "Pembacaan dan dashboard",
        baris: [
          ["UV tinggi padahal lemari tertutup", "Cari celah cahaya. Periksa lampu: neon memancarkan UV meski tampak biasa. Baru dipindah dari ruang terang? Tunggu beberapa menit."],
          ["Suhu terasa terlalu tinggi", "Pastikan alat tidak menempel sumber panas, tidak kena matahari langsung, dan udara mengalir bebas."],
          ["Alat tidak muncul di dashboard", "Pastikan alat sudah tersambung Wi-Fi, sudah diklaim, dan ID Alat diketik persis sama, termasuk huruf besar-kecil."],
          ["Klaim ditolak", "Kode salah (baca ulang di layar), alat sudah diklaim orang lain (pemilik lama harus menekan Lepas), atau alat belum pernah tersambung internet."],
        ],
      },
      {
        jenis: "tabel",
        judul: "Akun dan notifikasi",
        baris: [
          ["Notifikasi Telegram tidak masuk", "Pastikan Chat ID terdaftar dan tombol Uji berhasil, sudah pernah kirim /start, bot masih anggota grup, dan alat sudah diklaim."],
          ["Email undangan tidak diterima", "Periksa Spam dan Promosi, pastikan ejaan email benar. Tetap kosong? Hubungi kami."],
          ["Tautan undangan kedaluwarsa", "Hubungi kami untuk undangan baru. Sudah pernah membuat sandi? Cukup masuk seperti biasa."],
          ["Lupa kata sandi", "Tekan tautan atur ulang di halaman Masuk. Periksa juga folder Spam."],
          ["Ganti jaringan Wi-Fi", "Dari jauh: kirim /resetwifi <id alat> lewat bot, lalu ikuti konfirmasinya. Hanya Wi-Fi yang terhapus."],
        ],
      },
    ],
  },
  {
    id: "batasan",
    judul: "Batasan alat",
    blok: [
      {
        jenis: "daftar",
        daftar: [
          "Mendeteksi kebocoran UV, bukan kepatuhan standar museum (butuh spektroradiometer terkalibrasi).",
          "Tidak mengukur cahaya tampak (lux); fokus pada UV yang paling merusak.",
          "Butuh listrik terus-menerus. Tidak berbaterai.",
          "Tidak tahan air, hanya untuk dalam ruangan.",
          "Memantau, bukan mengendalikan: tidak menyalakan pendingin atau pengering udara.",
          "Satu unit untuk satu ruang. Banyak unit bisa dipantau dari satu akun.",
          "Notifikasi butuh internet. Tanpa jaringan, alarm lokal tetap berbunyi.",
        ],
      },
    ],
  },
  {
    id: "garansi",
    judul: "Garansi dan dukungan",
    blok: [
      { jenis: "teks", teks: "Garansi dan maintenance gratis 3 bulan sejak pembelian. Garansi mencakup kerusakan komponen dan penggantian sensor dalam pemakaian wajar." },
      {
        jenis: "daftar",
        judul: "Garansi tidak berlaku bila alat",
        daftar: ["Dibongkar sendiri", "Terkena cairan", "Terjatuh", "Memakai adaptor yang tidak sesuai"],
      },
      {
        jenis: "daftar",
        judul: "Saat menghubungi kami, sertakan",
        daftar: ["ID Alat", "Tulisan di layar", "Keterangan singkat kondisi", "Foto alat dan lokasi pemasangannya"],
      },
      { jenis: "teks", teks: "Institusi di DIY: kami antar unit, pasang, setel ambang, daftarkan akun, dan latih petugas koleksi." },
    ],
  },
  {
    id: "spesifikasi",
    judul: "Spesifikasi",
    blok: [
      {
        jenis: "tabel",
        judul: "Komponen",
        baris: [
          ["ESP8266 Wemos D1 Mini", "Mikrokontroler ber-Wi-Fi: olah sensor, hitung BRI, kirim data"],
          ["SHT3x", "Suhu dan kelembapan, digital, terkalibrasi pabrik"],
          ["GUVA-S12SD", "Iradiansi ultraviolet, keluaran analog"],
          ["LCD 16×2", "Pembacaan dan status"],
          ["Buzzer", "Alarm suara"],
        ],
      },
      {
        jenis: "tabel",
        judul: "Pengukuran",
        baris: [
          ["Suhu", "°C, satu angka di belakang koma"],
          ["Kelembapan", "Persen (%) relatif"],
          ["UV", "Indeks 0-11; peka 280-380 nm, tidak terpengaruh cahaya tampak"],
          ["Daya", "USB 5 V tanpa baterai, untuk ruangan kering"],
        ],
      },
      {
        jenis: "tabel",
        judul: "Selang waktu",
        baris: [
          ["Baca sensor dan layar", "2 detik"],
          ["Kirim data", "30 detik; Mode Mandiri 15 menit"],
          ["Peringatan offline", "Setelah 10 menit tanpa data"],
          ["Portal konfigurasi", "Aktif 3 menit"],
        ],
      },
      {
        jenis: "tabel",
        judul: "Jaringan dan data",
        baris: [
          ["Wi-Fi", "2,4 GHz; portal JatayuGuard-AP di 192.168.4.1"],
          ["Pengiriman", "Sambungan terenkripsi"],
          ["Pengaturan", "Tersimpan di alat, bertahan saat daya dicabut"],
          ["Tanpa internet", "Gagal kirim 3 menit: sambung ulang Wi-Fi. 10 menit: menyala ulang sendiri. 3 kali tanpa hasil: Mode Mandiri, tetap mengukur dan membunyikan alarm."],
        ],
      },
    ],
  },
];

export const PANDUAN = {
  judul: "Panduan JatayuGuard",
  pengantar:
    "Cara memasang, menyambungkan, dan memakai JatayuGuard tanpa latar belakang teknis. Pada pemakaian pertama, ikuti bab 1-6 berurutan.",
  unduh: "Unduh buku panduan (PDF)",
  unduhKeterangan: "28 halaman, 1,3 MB",
  bantuan: "Butuh bantuan sekarang?",
} as const;

/* ---------------------------------------------------------------------------
   Metadata (KONTEN.md §5)
   ------------------------------------------------------------------------ */
export const META = {
  beranda: {
    title: "JatayuGuard: Pemantau Suhu, Kelembapan, dan UV Lemari Batik",
    description:
      "Pantau suhu, kelembapan, dan ultraviolet lemari batik tiap 30 detik. Status aman, waspada, atau bahaya langsung ke Telegram. Pre-order Rp350.000.",
  },
  produk: {
    title: "Spesifikasi JatayuGuard dan Cara Kerja Batik Risk Index",
    description:
      "Sensor SHT3x dan GUVA-S12SD, data tiap 30 detik, dikalibrasi di BBSPJIKKP. Lihat cara Batik Risk Index menghitung risiko kain.",
  },
  institusi: {
    title: "JatayuGuard untuk Museum dan Galeri Batik",
    description:
      "Paket 10 unit Rp3.200.000 dengan pemasangan, penyetelan ambang, dan pelatihan petugas. Diuji di Museum Batik Yogyakarta.",
  },
  preorder: {
    title: "Pre-order JatayuGuard",
    description:
      "Pesan JatayuGuard dengan uang muka Rp150.000 per unit. Dirakit dan diuji di Yogyakarta.",
  },
  panduan: {
    title: "Panduan Pemakaian JatayuGuard",
    description: "Cara memasang, membaca status, dan mengatur ambang JatayuGuard.",
  },
} as const;
