/**
 * Endpoint tunggal untuk formulir institusional (brief §6.2).
 *
 * Ini SATU-SATUNYA bagian proyek yang butuh backend. Sengaja dibuat sesederhana
 * mungkin: satu route, tanpa database, tanpa dependensi tambahan — Resend
 * dipanggil lewat REST API pakai fetch bawaan.
 *
 * Kredensial dibaca dari environment variable, tidak pernah di-hardcode.
 * Lihat .env.example.
 *
 * Balasan memakai `Response.json()` bawaan Web API, BUKAN `NextResponse`.
 * Keduanya identik di sini — NextResponse.json hanyalah pembungkus tipis di
 * atasnya, dan route handler Next.js menerima Response standar apa adanya.
 * Bedanya: tanpa impor "next/server", modul ini bisa diimpor langsung oleh
 * `node --test` tanpa bundler. Itulah yang membuat lapisan paling terbuka di
 * proyek ini bisa diuji (lihat route.test.ts) tanpa memasang runner apa pun.
 */

const BATAS = { nama: 100, institusi: 150, email: 200, pesan: 2000 } as const;

type Muatan = {
  nama?: unknown;
  institusi?: unknown;
  email?: unknown;
  pesan?: unknown;
  /** Honeypot — harus selalu kosong. */
  "perusahaan-alt"?: unknown;
};

const teks = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/* Header baris tunggal: baris baru dan spasi ganda dirapatkan. Resend memakai
   REST/JSON, jadi tidak ada header injection klasik seperti SMTP mentah —
   tapi subject dengan baris baru tetap tampil berantakan di klien email. */
const satuBaris = (v: string) => v.replace(/\s+/g, " ");

/* ---------------------------------------------------------------------------
   Pembatas laju.

   Tanpa ini endpoint-nya adalah pemicu email terbuka: siapa pun bisa
   memanggilnya berulang-ulang, menghabiskan kuota Resend, membanjiri inbox
   tujuan, dan membuat domain pengirim ditandai spam. Honeypot tidak menolong
   di sini — ia hanya menyaring bot naif yang mengisi semua field, sementara
   permintaan yang formatnya benar tetap lolos.

   BATASNYA in-memory dan karena itu PER-INSTANCE. Di Vercel yang serverless,
   trafik bisa tersebar ke beberapa instance sehingga batas efektifnya lebih
   longgar daripada angka di bawah, dan penghitung hilang saat instance
   didaur ulang. Itu disengaja: ini palang pertama yang tidak menambah
   dependensi apa pun. Kalau nanti serangan datang serius, ganti Map ini
   dengan Vercel KV atau Upstash Redis — antarmuka `lewatiBatas()` tidak
   perlu berubah.
   ------------------------------------------------------------------------ */

const JENDELA_MS = 10 * 60 * 1000; // 10 menit
const MAKS_PER_JENDELA = 3;
/** Jaring pengaman memori kalau lalu lintasnya ramai/terdistribusi. */
const MAKS_ENTRI = 5000;

const jejak = new Map<string, number[]>();

function alamatPemanggil(request: Request) {
  /* x-forwarded-for bisa berisi rantai "klien, proxy1, proxy2" — yang paling
     kiri adalah klien. Header ini bisa dipalsukan kalau aplikasi tidak berada
     di balik proxy tepercaya; di Vercel ia ditulis ulang oleh edge network,
     jadi aman dipakai di sana. */
  const maju = request.headers.get("x-forwarded-for");
  if (maju) return maju.split(",")[0]!.trim();
  return request.headers.get("x-real-ip")?.trim() || "tak-dikenal";
}

/** true kalau permintaan ini HARUS ditolak. */
function lewatiBatas(kunci: string) {
  const sekarang = Date.now();

  /* Buang entri kedaluwarsa sekalian, supaya Map tidak tumbuh selamanya
     tanpa perlu timer terpisah. */
  if (jejak.size > MAKS_ENTRI) {
    for (const [k, v] of jejak) {
      if (v.every((t) => sekarang - t >= JENDELA_MS)) jejak.delete(k);
    }
  }

  const sebelumnya = (jejak.get(kunci) ?? []).filter(
    (t) => sekarang - t < JENDELA_MS,
  );

  if (sebelumnya.length >= MAKS_PER_JENDELA) {
    jejak.set(kunci, sebelumnya);
    return true;
  }

  sebelumnya.push(sekarang);
  jejak.set(kunci, sebelumnya);
  return false;
}

/** Validasi email sederhana. Sengaja longgar: tugasnya menyaring salah ketik,
    bukan menolak alamat sah yang bentuknya tidak biasa. */
const emailWajar = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function escapeHtml(v: string) {
  return v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    /* Konteks sekarang cuma text node, jadi apostrof belum jadi masalah.
       Disertakan supaya tetap aman kalau nilai ini nanti dipakai di dalam
       atribut ber-kutip-tunggal. */
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  if (lewatiBatas(alamatPemanggil(request))) {
    return Response.json(
      {
        pesan:
          "Terlalu banyak permintaan dari koneksi ini. Coba lagi beberapa menit lagi, atau hubungi kami lewat WhatsApp.",
      },
      { status: 429, headers: { "Retry-After": String(JENDELA_MS / 1000) } },
    );
  }

  let data: Muatan;
  try {
    data = await request.json();
  } catch {
    return Response.json(
      { pesan: "Format permintaan tidak dikenali." },
      { status: 400 },
    );
  }

  /* Honeypot: bot mengisi semua field, manusia tidak pernah melihat yang ini.
     Balas 200 supaya bot tidak belajar bahwa jebakannya ketahuan. */
  if (teks(data["perusahaan-alt"])) {
    return Response.json({ ok: true });
  }

  const nama = teks(data.nama);
  const institusi = teks(data.institusi);
  const email = teks(data.email);
  const pesan = teks(data.pesan);

  /* Error dikembalikan per field supaya klien bisa menyorot input yang salah
     dan memindahkan fokus ke sana. */
  const galat: Record<string, string> = {};
  if (!nama) galat.nama = "Nama wajib diisi.";
  else if (nama.length > BATAS.nama) galat.nama = "Nama terlalu panjang.";

  if (!institusi) galat.institusi = "Institusi wajib diisi.";
  else if (institusi.length > BATAS.institusi)
    galat.institusi = "Nama institusi terlalu panjang.";

  if (!email) galat.email = "Email wajib diisi.";
  else if (!emailWajar(email))
    galat.email = "Format email belum benar. Contoh: nama@museum.go.id";
  else if (email.length > BATAS.email) galat.email = "Email terlalu panjang.";

  if (pesan.length > BATAS.pesan) galat.pesan = "Pesan terlalu panjang.";

  if (Object.keys(galat).length > 0) {
    return Response.json({ galat }, { status: 400 });
  }

  const kunci = process.env.RESEND_API_KEY;
  const tujuan = process.env.KONTAK_EMAIL_TUJUAN;
  const pengirim = process.env.KONTAK_EMAIL_PENGIRIM;

  /* Belum dikonfigurasi: jangan pura-pura berhasil. Pengunjung institusional
     yang mengira pesannya terkirim padahal hilang jauh lebih merugikan
     daripada pesan galat yang jujur. */
  if (!kunci || !tujuan || !pengirim) {
    /* Sebut variabel mana yang kurang, jangan cuma daftar semuanya. Log ini
       biasanya dibaca dari dashboard hosting tanpa akses ke kode, jadi ia
       harus cukup untuk mendiagnosis sendiri. Nilainya TIDAK pernah ikut
       dicetak — hanya namanya. */
    const kurang = [
      !kunci && "RESEND_API_KEY",
      !tujuan && "KONTAK_EMAIL_TUJUAN",
      !pengirim && "KONTAK_EMAIL_PENGIRIM",
    ].filter(Boolean);
    console.error(
      `[kontak] Env belum lengkap. Belum diisi: ${kurang.join(", ")}. ` +
        "Di Vercel, variabel diatur di Settings > Environment Variables, " +
        "lalu deployment harus dijalankan ulang agar terbaca.",
    );
    return Response.json(
      {
        pesan:
          "Formulir belum aktif. Sementara ini silakan hubungi kami lewat WhatsApp.",
      },
      { status: 503 },
    );
  }

  const isi = `
    <h2>Permintaan institusional JatayuGuard</h2>
    <p><strong>Nama:</strong> ${escapeHtml(nama)}</p>
    <p><strong>Institusi:</strong> ${escapeHtml(institusi)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Pesan:</strong></p>
    <p>${escapeHtml(pesan || "(tidak diisi)").replace(/\n/g, "<br>")}</p>
  `;

  try {
    const balasan = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${kunci}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: pengirim,
        to: [tujuan],
        /* Balas langsung ke pengirim formulir, bukan ke alamat sistem. */
        reply_to: email,
        subject: satuBaris(`Permintaan institusional dari ${institusi}`),
        html: isi,
      }),
    });

    if (!balasan.ok) {
      console.error("[kontak] Resend gagal:", balasan.status, await balasan.text());
      return Response.json(
        {
          pesan:
            "Pesan gagal terkirim. Coba lagi sebentar lagi, atau hubungi kami lewat WhatsApp.",
        },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (e) {
    console.error("[kontak] Kesalahan jaringan:", e);
    return Response.json(
      {
        pesan:
          "Tidak bisa menghubungi server email. Periksa koneksi Anda, atau hubungi kami lewat WhatsApp.",
      },
      { status: 502 },
    );
  }
}
