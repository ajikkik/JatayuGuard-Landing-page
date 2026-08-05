/**
 * Seluruh copy landing page — diambil langsung dari proposal.md.
 * Angka statistik JANGAN diubah tanpa cek ulang ke proposal (roadmap Fase 8).
 */

export const HERO = {
  eyebrow: "Nglorod",
  tagline: "Teknologi Presisi, Garda Terdepan Pelindung Budaya",
  judul: "Batik rusak diam-diam,",
  judulAksen: "jauh sebelum terlihat.",
  /* 19 kata, 2–3 baris. Versi sebelumnya 30 kata dan jatuh jadi empat baris
     penuh di tengah hero: paragraf terpanjang di halaman duduk tepat di antara
     headline dan tombol, di satu-satunya tempat yang tidak boleh melambat.
     Isi yang dipangkas ("baru disadari setelah nilai aset budaya itu hilang")
     bukan hilang — itu persis yang dikerjakan section Nyanting di bawahnya. */
  deskripsi:
    "Serat alami batik menyerap lembap. Suhu dan kelembaban yang menyimpang memudarkan warna serta melapukkan serat tanpa tanda kasat mata.",
  /* Trust marker muncul di hero, bukan ditunda sampai section 4 (brief §2). */
  trust: [
    "Produk lokal Yogyakarta",
    "4,49/5 skor kepentingan & inovasi",
    "89,5% responden beri skor 4–5",
  ],
} as const;

export const MASALAH = {
  eyebrow: "Nyanting",
  judul: "Skala industrinya besar.",
  judulAksen: "Perlindungannya nyaris tidak ada.",
  deskripsi:
    "Batik diakui UNESCO sejak 2009 dan menopang ribuan unit usaha di seluruh Indonesia. Tapi sebagian besar pengrajin, kolektor, museum, dan penyelenggara pameran belum punya alat pemantau yang akurat sekaligus terjangkau.",
  statistik: [
    {
      angka: "5.946",
      satuan: "unit usaha",
      keterangan: "Industri batik nasional tersebar di 11 provinsi (BPS)",
    },
    {
      angka: "US$30,62",
      satuan: "juta",
      keterangan: "Nilai ekspor batik nasional 2025, tumbuh 13,03% dari 2024",
    },
    {
      angka: "Rp1–5",
      satuan: "juta / lembar",
      keterangan: "Nilai satu lembar batik tulis premium, lebih tinggi untuk koleksi museum",
    },
  ],
  ambang: {
    judul: "Ambang acuan pengujian tekstil",
    keterangan:
      "Kondisi atmosfer standar yang umum dijadikan acuan pengujian tekstil. Penyimpangan berkepanjangan dari titik ini mempercepat kerusakan serat.",
    nilai: [
      { label: "Kelembaban relatif", nilai: "65", satuan: "% RH" },
      { label: "Suhu", nilai: "20", satuan: "°C" },
    ],
  },
} as const;

export const SOLUSI = {
  eyebrow: "Nyelup",
  judul: "Bukan angka mentah.",
  judulAksen: "Status risiko yang langsung terbaca.",
  deskripsi:
    "JatayuGuard mengintegrasikan suhu, kelembaban, dan intensitas cahaya ke dalam satu indikator: Batik Risk Index. Berbeda dari data logger generik yang menuntut Anda menafsirkan angka sendiri.",
  /* Judul lama "Coba sendiri" mengundang interaksi, padahal di layar lebar
     yang pertama terjadi justru sebaliknya: slider bergerak sendiri mengikuti
     scroll (scrub ScrollTrigger). Ekspektasi dan kenyataan tidak cocok, dan
     pengunjung sempat mengira demonya rusak. Judul & keterangan sekarang
     menyebut dua-duanya. */
  demo: {
    judul: "Lihat sendiri",
    keterangan:
      "Scroll untuk melihat kondisi ruang memburuk dengan sendirinya, atau ambil alih kapan saja lewat slider di bawah.",
  },
  fitur: [
    {
      nama: "Sistem Peringatan Dini",
      deskripsi:
        "Begitu risiko terdeteksi meningkat, sistem otomatis mengirim notifikasi ke Telegram Anda, sehingga tindakan pencegahan bisa diambil sebelum kerusakan terjadi.",
    },
    {
      nama: "Add-on Fan & Dehumidifier",
      deskripsi:
        "Untuk ruang dengan risiko kelembaban tinggi, fan dan dehumidifier dapat diintegrasikan langsung dengan sistem. Bukan hanya memantau, tapi membantu mengendalikan.",
    },
    {
      nama: "Layanan Purna Jual",
      deskripsi:
        "Maintenance gratis 3 bulan pertama dan garansi penggantian komponen 1 tahun: keandalan jangka panjang untuk institusi, bukan sekadar transaksi sekali beli.",
    },
  ],
  perangkat: {
    judul: "Di dalam gunungan",
    keterangan:
      "Casing 3D print berbentuk gunungan, elemen ikonik wayang yang melambangkan gerbang pembuka sekaligus penjaga. Bukan casing plastik pabrikan tanpa nilai lokal.",
    komponen: [
      { nama: "ESP8266 Wemos D1 Mini", peran: "Mikrokontroler & pengolah Batik Risk Index" },
      { nama: "DHT22", peran: "Sensor suhu & kelembaban" },
      { nama: "LDR", peran: "Sensor intensitas cahaya" },
    ],
  },
} as const;

export const VALIDASI = {
  eyebrow: "Ngeringkan",
  judul: "Divalidasi 59 responden,",
  judulAksen: "bukan asumsi tim.",
  deskripsi:
    "Survei daring kepada pemilik dan pewaris kain batik, pecinta budaya, hingga calon pengguna institusional.",
  metrik: [
    {
      angka: "4,49",
      dari: "/5",
      label: "Skor kepentingan & inovasi",
      keterangan: "51 dari 57 responden (89,5%) memberi skor 4 atau 5",
    },
    {
      angka: "69,5",
      dari: "%",
      label: "Menilai harga wajar",
      keterangan: "41 dari 59 responden menilai Rp380.000/unit terjangkau atau masuk akal",
    },
    {
      angka: "96,6",
      dari: "%",
      label: "Menunjuk museum sebagai prioritas",
      keterangan:
        "57 dari 59 responden menyebut museum & lembaga pelestarian paling wajib menggunakan JatayuGuard",
    },
  ],
  /* TAM/SAM/SOM DIHAPUS dari halaman ini. Itu materi pitch deck investor:
     kurator museum tidak peduli ukuran pasar Anda, dan menampilkannya memberi
     sinyal "proyek yang sedang mencari pendanaan", bukan "produk yang bisa
     saya beli". Angkanya masih ada di proposal.md kalau dibutuhkan untuk
     halaman investor terpisah. */

  /* Penyebut butir pertama memang 57, bukan 59. Angka yang berpindah-pindah
     tanpa penjelasan adalah hal pertama yang dicurigai pembaca procurement,
     jadi selisihnya disebut sendiri di halaman — bukan disembunyikan dengan
     memaksa semuanya jadi 59. */
  catatanMetrik:
    "Dua responden tidak menjawab butir skor kepentingan & inovasi, sehingga penyebutnya 57 dari total 59 responden.",

  /* CATATAN ISI — penting.
     Kedua kalimat di bawah adalah SARAN PENGEMBANGAN, bukan pujian. Versi
     sebelumnya mengangkat kalimat Sujono sebagai kutipan paling menonjol di
     section ini, dengan tipografi display terbesar. Efeknya kebalikan dari
     yang diinginkan: yang tertanam di kepala pembaca adalah "berarti datanya
     belum akurat" — tepat di titik ia sedang menimbang membeli.

     Sekarang keduanya diperlakukan sebagai apa adanya: masukan yang DIJAWAB.
     Kritik yang dijawab menaikkan kepercayaan; kritik yang dibiarkan
     menggantung menurunkannya. Yang memimpin section tetap angka survei.

     >>> TOLONG DIPERIKSA: `tanggapan` butir pertama menjanjikan sensor UV di
     versi berikutnya. Itu klaim roadmap yang hanya tim yang bisa memastikan.
     Ubah atau hapus kalau peta pengembangannya berbeda. Tanggapan butir kedua
     sudah sejalan dengan fitur yang dijanjikan di paket harga (dashboard
     real-time + notifikasi Telegram). */
  masukan: {
    judul: "Masukan penguji & peta pengembangan",
    keterangan:
      "Purwarupa diuji langsung oleh pengelola museum dan praktisi teknik. Keduanya memberi catatan pengembangan, dan kami cantumkan apa adanya beserta jawabannya.",
    daftar: [
      {
        nama: "Sujono",
        jabatan: "Wakil Pengelola Museum Batik Yogyakarta",
        catatan:
          "Alatnya masih dapat dikembangkan lagi dengan mengganti sensor cahaya menjadi sensor ultraviolet agar datanya lebih akurat.",
        tanggapan:
          "Sensor UV masuk peta pengembangan versi berikutnya. Unit saat ini memakai LDR untuk membaca intensitas cahaya, yang sudah cukup untuk memicu peringatan paparan berlebih sekaligus menjadi variabel ketiga di samping suhu & kelembaban.",
      },
      {
        nama: "Dwi Mochtar Wahyu",
        jabatan: "Kepala Program Jurusan SIJA, SMK Negeri 2 Yogyakarta",
        catatan:
          "Kunci dari produk ini adalah dapat dipantau secara real-time. Karena jika tidak ada, akan kalah saing dengan produk yang lain.",
        tanggapan:
          "Sudah terpenuhi sejak unit pertama. Setiap perangkat mengirim data ke dashboard real-time dan menembakkan notifikasi Telegram otomatis begitu ambang risiko terlampaui.",
      },
    ],
  },
} as const;

export const PENUTUP = {
  eyebrow: "Dadi",
  judul: "Setiap lembar yang terselamatkan",
  judulAksen: "adalah warisan yang tetap terjaga.",
  deskripsi:
    "Mulai pantau ruang penyimpanan batik Anda hari ini, sebelum kerusakan menjadi hal yang hanya bisa disesali.",
  harga: [
    {
      nama: "Satuan",
      untuk: "Kolektor & pewaris batik",
      angka: "Rp380.000",
      satuan: "per unit",
      rincian: [
        "1 unit JatayuGuard siap pakai",
        "Dashboard monitoring real-time",
        "Notifikasi Telegram otomatis",
        "Maintenance gratis 3 bulan pertama",
      ],
    },
    {
      nama: "Paket Institusi",
      untuk: "Museum, showroom & penyelenggara pameran",
      angka: "Rp3.500.000",
      satuan: "per 10 unit",
      rincian: [
        "10 unit JatayuGuard",
        "Pendampingan instalasi",
        "Garansi penggantian komponen 1 tahun",
        "Opsi add-on Fan & Dehumidifier",
      ],
    },
  ],
  formulir: {
    judul: "Butuh penawaran formal?",
    keterangan:
      "Untuk kebutuhan procurement institusional, kirim detail lewat formulir ini. Kami balas ke email Anda dalam 1×24 jam.",
  },
} as const;
