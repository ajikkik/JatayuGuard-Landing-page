import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { AMBANG_BAWAAN, hitungBri, skorRh, skorSuhu, skorUv, statusDari } from "./risiko.ts";

/**
 * Batik Risk Index harus sama persis dengan Persamaan (1)-(4) di artikel
 * FIKSI 2026. Semua kasus bernama di bawah diambil dari pembacaan nyata di
 * artikel (§4.1.2 dan Gambar 4d). Kalau salah satu gagal, situs menampilkan
 * angka yang berbeda dari yang dibaca juri dan pembeli.
 */

const LEMARI_UTARA = { ...AMBANG_BAWAAN, rh: 60 };

describe("kasus dari artikel", () => {
  const kasus = [
    { nama: "Lemari Barat", baca: { suhu: 29.9, rh: 74.8, uv: 0 }, ambang: AMBANG_BAWAAN, nilai: 50, status: "waspada" },
    { nama: "Lemari Timur", baca: { suhu: 30.4, rh: 58.5, uv: 0.46 }, ambang: AMBANG_BAWAAN, nilai: 30, status: "aman" },
    { nama: "Lemari Utara", baca: { suhu: 30.3, rh: 62.2, uv: 0 }, ambang: LEMARI_UTARA, nilai: 65, status: "waspada" },
    { nama: "notifikasi Telegram", baca: { suhu: 30.6, rh: 69.1, uv: 0 }, ambang: AMBANG_BAWAAN, nilai: 48, status: "waspada" },
    { nama: "Barat terkoreksi", baca: { suhu: 30.1, rh: 75.4, uv: 0 }, ambang: AMBANG_BAWAAN, nilai: 65, status: "waspada" },
    { nama: "Timur terkoreksi", baca: { suhu: 30.6, rh: 56.1, uv: 0 }, ambang: AMBANG_BAWAAN, nilai: 30, status: "aman" },
    { nama: "Utara terkoreksi", baca: { suhu: 30.5, rh: 61.8, uv: 0 }, ambang: LEMARI_UTARA, nilai: 65, status: "waspada" },
  ] as const;

  for (const k of kasus) {
    it(`${k.nama} → ${k.nilai} ${k.status}`, () => {
      const h = hitungBri(k.baca, k.ambang);
      assert.equal(h.nilai, k.nilai);
      assert.equal(h.status, k.status);
    });
  }
});

describe("batas skor", () => {
  it("suhu: 0 sampai Tmax−2, 15 sampai Tmax, 30 di atasnya", () => {
    assert.equal(skorSuhu(28, 30), 0);
    assert.equal(skorSuhu(28.01, 30), 15);
    assert.equal(skorSuhu(30, 30), 15);
    assert.equal(skorSuhu(30.01, 30), 30);
  });

  it("kelembapan: 0 sampai Hmax−5, 18 sampai Hmax, 35 di atasnya", () => {
    assert.equal(skorRh(65, 70), 0);
    assert.equal(skorRh(65.1, 70), 18);
    assert.equal(skorRh(70, 70), 18);
    assert.equal(skorRh(70.1, 70), 35);
  });

  it("UV: 0 di bawah separuh Umax, 18 mulai separuh, 35 mulai Umax", () => {
    assert.equal(skorUv(0.99, 2), 0);
    assert.equal(skorUv(1, 2), 18);
    assert.equal(skorUv(1.99, 2), 18);
    assert.equal(skorUv(2, 2), 35);
  });
});

describe("status", () => {
  it("0-34 aman, 35-69 waspada, 70 ke atas bahaya", () => {
    assert.equal(statusDari(0), "aman");
    assert.equal(statusDari(34), "aman");
    assert.equal(statusDari(35), "waspada");
    assert.equal(statusDari(69), "waspada");
    assert.equal(statusDari(70), "bahaya");
    assert.equal(statusDari(100), "bahaya");
  });

  it("ketiga faktor penuh menghasilkan 100 bahaya", () => {
    const h = hitungBri({ suhu: 35, rh: 85, uv: 3 });
    assert.equal(h.nilai, 100);
    assert.equal(h.status, "bahaya");
  });
});

describe("faktor dominan", () => {
  it("null saat semua skor nol", () => {
    assert.equal(hitungBri({ suhu: 25, rh: 50, uv: 0 }).dominan, null);
  });

  it("menunjuk skor terbesar", () => {
    assert.equal(hitungBri({ suhu: 29.9, rh: 74.8, uv: 0 }).dominan, "rh");
    assert.equal(hitungBri({ suhu: 30.4, rh: 58.5, uv: 0.46 }).dominan, "suhu");
    assert.equal(hitungBri({ suhu: 25, rh: 50, uv: 2.5 }).dominan, "uv");
  });
});
