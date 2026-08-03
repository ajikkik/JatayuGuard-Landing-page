import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { POST } from "./route.ts";

/**
 * Test endpoint formulir institusional.
 *
 * PENTING: file ini sengaja dijalankan TANPA RESEND_API_KEY di environment.
 * Dengan begitu jalur pengiriman tidak pernah tersentuh dan tidak ada satu pun
 * email sungguhan yang terkirim saat test berjalan. Batas yang diuji di sini
 * adalah lapisan validasi & pembatas laju — persis bagian yang menghadap
 * internet terbuka.
 *
 * Setiap test memakai IP berbeda karena pembatas laju menyimpan state di level
 * modul; tanpa itu test yang jalan belakangan akan tertolak oleh test
 * sebelumnya.
 */

let nomor = 0;
/** Permintaan palsu dengan IP unik, supaya antar-test tidak saling menjegal. */
function minta(muatan: unknown, ip = `10.0.0.${++nomor}`) {
  return new Request("http://localhost/api/kontak", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: typeof muatan === "string" ? muatan : JSON.stringify(muatan),
  });
}

const LENGKAP = {
  nama: "Sri Handayani",
  institusi: "Museum Batik Yogyakarta",
  email: "sri@museumbatik.go.id",
  pesan: "Mohon penawaran untuk 10 unit.",
};

describe("POST /api/kontak — validasi", () => {
  it("menolak body yang bukan JSON", async () => {
    const res = await POST(minta("{bukan json"));
    assert.equal(res.status, 400);
  });

  it("mengembalikan galat PER FIELD, bukan satu pesan gabungan", async () => {
    const res = await POST(minta({ nama: "", institusi: "", email: "" }));
    assert.equal(res.status, 400);
    const { galat } = await res.json();
    /* Klien memakai kunci ini untuk menyorot input dan memindahkan fokus ke
       field bermasalah pertama. Kalau bentuknya berubah, formulir diam-diam
       kehilangan kemampuan itu tanpa ada yang gagal. */
    assert.deepEqual(Object.keys(galat).sort(), ["email", "institusi", "nama"]);
  });

  it("menolak email yang jelas salah ketik", async () => {
    for (const email of ["bukan-email", "a@b", "a@b.c", "tanpa@titik", "@kosong.id"]) {
      const res = await POST(minta({ ...LENGKAP, email }));
      assert.equal(res.status, 400, `seharusnya ditolak: ${email}`);
      assert.ok((await res.json()).galat.email);
    }
  });

  it("menerima alamat sah yang bentuknya tidak biasa", async () => {
    /* Validasinya sengaja longgar: tugasnya menyaring salah ketik, bukan
       menolak alamat institusi yang formatnya tidak lazim. */
    for (const email of [
      "nama+arsip@museum.go.id",
      "a.b.c@sub.domain.ac.id",
      "kurator@museum-batik.id",
    ]) {
      const res = await POST(minta({ ...LENGKAP, email }));
      assert.notEqual(res.status, 400, `seharusnya diterima: ${email}`);
    }
  });

  it("menolak field yang melebihi batas panjang", async () => {
    const res = await POST(minta({ ...LENGKAP, nama: "a".repeat(101) }));
    assert.equal(res.status, 400);
    assert.ok((await res.json()).galat.nama);
  });

  it("menerima pesan kosong — hanya nama, institusi, dan email yang wajib", async () => {
    const res = await POST(minta({ ...LENGKAP, pesan: "" }));
    assert.notEqual(res.status, 400);
  });

  it("membalas 503, bukan pura-pura berhasil, saat kredensial belum diisi", async () => {
    /* Pengunjung institusional yang mengira pesannya terkirim padahal hilang
       jauh lebih merugikan daripada pesan galat yang jujur. */
    const res = await POST(minta(LENGKAP));
    assert.equal(res.status, 503);
    const { pesan, ok } = await res.json();
    assert.notEqual(ok, true);
    assert.match(pesan, /WhatsApp/);
  });
});

describe("POST /api/kontak — honeypot", () => {
  it("membalas 200 supaya bot tidak belajar jebakannya ketahuan", async () => {
    const res = await POST(minta({ ...LENGKAP, "perusahaan-alt": "Acme Corp" }));
    assert.equal(res.status, 200);
    assert.equal((await res.json()).ok, true);
  });

  it("menjebak lebih dulu, sebelum validasi maupun pengiriman", async () => {
    /* Isian bot biasanya juga ngawur di field lain. Kalau urutannya terbalik,
       bot dapat 400 dan tahu jebakannya ada. */
    const res = await POST(minta({ email: "x", "perusahaan-alt": "bot" }));
    assert.equal(res.status, 200);
  });
});

describe("POST /api/kontak — pembatas laju", () => {
  it("menolak permintaan keempat dari IP yang sama dalam satu jendela", async () => {
    const ip = "203.0.113.77";
    for (let i = 0; i < 3; i++) {
      const res = await POST(minta(LENGKAP, ip));
      assert.notEqual(res.status, 429, `permintaan ke-${i + 1} tidak boleh ditolak`);
    }

    const res = await POST(minta(LENGKAP, ip));
    assert.equal(res.status, 429);
    assert.ok(res.headers.get("Retry-After"), "429 wajib menyertakan Retry-After");
  });

  it("menghitung per-IP, bukan global", async () => {
    /* Kalau penghitungnya global, satu pengunjung yang iseng bisa mengunci
       formulir untuk semua orang. */
    const ip = "203.0.113.88";
    for (let i = 0; i < 4; i++) await POST(minta(LENGKAP, ip));

    const lain = await POST(minta(LENGKAP, "203.0.113.99"));
    assert.notEqual(lain.status, 429);
  });

  it("menutup jalur sebelum body dibaca, termasuk untuk honeypot", async () => {
    /* Pembatas laju yang bisa dilewati hanya dengan mengisi honeypot bukan
       pembatas laju. */
    const ip = "203.0.113.111";
    for (let i = 0; i < 3; i++) await POST(minta(LENGKAP, ip));

    const res = await POST(minta({ "perusahaan-alt": "bot" }, ip));
    assert.equal(res.status, 429);
  });
});
