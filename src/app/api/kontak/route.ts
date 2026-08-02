import { NextResponse } from "next/server";

/**
 * Endpoint tunggal untuk formulir institusional (brief §6.2).
 *
 * Ini SATU-SATUNYA bagian proyek yang butuh backend. Sengaja dibuat sesederhana
 * mungkin: satu route, tanpa database, tanpa dependensi tambahan — Resend
 * dipanggil lewat REST API pakai fetch bawaan.
 *
 * Kredensial dibaca dari environment variable, tidak pernah di-hardcode.
 * Lihat .env.example.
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

/** Validasi email sederhana. Sengaja longgar: tugasnya menyaring salah ketik,
    bukan menolak alamat sah yang bentuknya tidak biasa. */
const emailWajar = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

function escapeHtml(v: string) {
  return v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let data: Muatan;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json(
      { pesan: "Format permintaan tidak dikenali." },
      { status: 400 },
    );
  }

  /* Honeypot: bot mengisi semua field, manusia tidak pernah melihat yang ini.
     Balas 200 supaya bot tidak belajar bahwa jebakannya ketahuan. */
  if (teks(data["perusahaan-alt"])) {
    return NextResponse.json({ ok: true });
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
    return NextResponse.json({ galat }, { status: 400 });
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
    return NextResponse.json(
      {
        pesan:
          "Formulir belum aktif. Sementara ini silakan hubungi kami lewat WhatsApp.",
      },
      { status: 503 },
    );
  }

  const isi = `
    <h2>Permintaan institusional — JatayuGuard</h2>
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
        subject: `Permintaan institusional dari ${institusi}`,
        html: isi,
      }),
    });

    if (!balasan.ok) {
      console.error("[kontak] Resend gagal:", balasan.status, await balasan.text());
      return NextResponse.json(
        {
          pesan:
            "Pesan gagal terkirim. Coba lagi sebentar lagi, atau hubungi kami lewat WhatsApp.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[kontak] Kesalahan jaringan:", e);
    return NextResponse.json(
      {
        pesan:
          "Tidak bisa menghubungi server email. Periksa koneksi Anda, atau hubungi kami lewat WhatsApp.",
      },
      { status: 502 },
    );
  }
}
