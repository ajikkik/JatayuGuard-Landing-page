import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { AWAL, RENTANG, campurHex, hitungRisiko } from "./risiko.ts";

/**
 * Unit test Batik Risk Index.
 *
 * Dijalankan dengan `npm test` → `node --test`. Node 24 melucuti anotasi tipe
 * TypeScript sendiri, jadi tidak ada runner, transpiler, atau dependensi
 * tambahan yang perlu dipasang.
 *
 * Kenapa file ini ada: `hitungRisiko` adalah satu-satunya logika bisnis di
 * proyek ini — ia yang menentukan apakah kurator diberi tahu koleksinya dalam
 * bahaya atau tidak. Kalau ambangnya bergeser tanpa sengaja, tidak ada yang
 * gagal: halaman tetap build, tetap lolos lint, tetap tampil rapi, dan hanya
 * berbohong. Karena itu yang diuji di bawah bukan angka persis melainkan
 * SIFAT yang harus selalu benar.
 */

describe("hitungRisiko", () => {
  it("menganggap kondisi acuan (20°C, 65% RH) sepenuhnya aman", () => {
    const h = hitungRisiko(RENTANG.suhu.ideal, RENTANG.rh.ideal);
    assert.equal(h.indeks, 0);
    assert.equal(h.status, "aman");
    assert.equal(h.label, "AMAN");
    /* Tanpa penyimpangan tidak boleh ada faktor dominan — kalau ada, catatan
       akan menuduh salah satu variabel padahal keduanya sempurna. */
    assert.equal(h.faktor, null);
  });

  it("tidak menghukum penyimpangan yang masih di dalam pita toleransi", () => {
    const suhu = RENTANG.suhu.ideal + RENTANG.suhu.toleransi;
    const rh = RENTANG.rh.ideal + RENTANG.rh.toleransi;
    assert.equal(hitungRisiko(suhu, rh).indeks, 0);
  });

  it("memperlakukan penyimpangan ke dua arah secara setara", () => {
    const atas = hitungRisiko(RENTANG.suhu.ideal + 10, RENTANG.rh.ideal);
    const bawah = hitungRisiko(RENTANG.suhu.ideal - 10, RENTANG.rh.ideal);
    assert.equal(atas.indeks, bawah.indeks);
  });

  it("naik monoton seiring kelembaban menjauh dari ambang", () => {
    let sebelumnya = -1;
    for (let rh = RENTANG.rh.ideal; rh <= RENTANG.rh.max; rh++) {
      const { indeks } = hitungRisiko(RENTANG.suhu.ideal, rh);
      assert.ok(
        indeks >= sebelumnya,
        `indeks turun di RH ${rh}: ${indeks} < ${sebelumnya}`,
      );
      sebelumnya = indeks;
    }
  });

  it("membobot kelembaban lebih berat daripada suhu", () => {
    /* Serat alami higroskopis (proposal §1). Kalau bobotnya pernah tertukar,
       demo akan meremehkan justru variabel yang paling merusak. */
    const rhEkstrem = hitungRisiko(RENTANG.suhu.ideal, RENTANG.rh.max);
    const suhuEkstrem = hitungRisiko(RENTANG.suhu.max, RENTANG.rh.ideal);
    assert.ok(
      rhEkstrem.indeks > suhuEkstrem.indeks,
      `RH ekstrem (${rhEkstrem.indeks}) harus > suhu ekstrem (${suhuEkstrem.indeks})`,
    );
  });

  it("menunjuk variabel yang paling menyumbang risiko", () => {
    assert.equal(hitungRisiko(RENTANG.suhu.ideal, 90).faktor, "rh");
    assert.equal(hitungRisiko(38, RENTANG.rh.ideal).faktor, "suhu");
  });

  it("bertahan di 0–100 di seluruh rentang slider", () => {
    for (let s = RENTANG.suhu.min; s <= RENTANG.suhu.max; s += RENTANG.suhu.step) {
      for (let r = RENTANG.rh.min; r <= RENTANG.rh.max; r += RENTANG.rh.step) {
        const { indeks } = hitungRisiko(s, r);
        assert.ok(
          indeks >= 0 && indeks <= 100 && Number.isInteger(indeks),
          `indeks di luar batas pada ${s}°C / ${r}%: ${indeks}`,
        );
      }
    }
  });

  it("melewati ketiga status di seluruh rentang, tanpa ada yang mustahil dicapai", () => {
    const terlihat = new Set<string>();
    for (let s = RENTANG.suhu.min; s <= RENTANG.suhu.max; s += RENTANG.suhu.step) {
      for (let r = RENTANG.rh.min; r <= RENTANG.rh.max; r += RENTANG.rh.step) {
        terlihat.add(hitungRisiko(s, r).status);
      }
    }
    assert.deepEqual([...terlihat].sort(), ["aman", "bahaya", "waspada"]);
  });

  it("memberi arah tindakan, bukan sekadar vonis, saat status BAHAYA", () => {
    const h = hitungRisiko(RENTANG.suhu.max, RENTANG.rh.max);
    assert.equal(h.status, "bahaya");
    assert.match(h.catatan, /sekarang\.$/);
  });

  it("tidak membingkai kondisi AMAN sebagai ancaman", () => {
    /* Kalau penyimpangan kecil pun ditulis menakutkan, indikatornya kehilangan
       arti dan pengguna berhenti mempercayainya. */
    const h = hitungRisiko(AWAL.suhu, AWAL.rh);
    assert.equal(h.status, "aman");
    assert.doesNotMatch(h.catatan, /risiko|bahaya|rapuh|jamur/i);
  });

  it("memulai demo di kondisi yang sedikit meleset tapi masih aman", () => {
    /* Kalau AWAL pernah digeser sampai WASPADA, kesan pertama demo berubah
       total: pengunjung disambut peringatan, bukan ajakan bereksperimen. */
    const h = hitungRisiko(AWAL.suhu, AWAL.rh);
    assert.equal(h.status, "aman");
    assert.ok(h.indeks > 0, "AWAL sengaja tidak persis di ambang acuan");
  });
});

describe("campurHex", () => {
  it("mengembalikan warna ujung apa adanya", () => {
    assert.equal(campurHex("#000000", "#ffffff", 0), "rgb(0 0 0)");
    assert.equal(campurHex("#000000", "#ffffff", 1), "rgb(255 255 255)");
  });

  it("menjepit t di luar 0–1 alih-alih menghasilkan kanal negatif", () => {
    assert.equal(campurHex("#000000", "#ffffff", -5), "rgb(0 0 0)");
    assert.equal(campurHex("#000000", "#ffffff", 5), "rgb(255 255 255)");
  });

  it("mencampur tiap kanal secara terpisah", () => {
    assert.equal(campurHex("#000000", "#ffffff", 0.5), "rgb(128 128 128)");
    assert.equal(campurHex("#ff0000", "#0000ff", 0.5), "rgb(128 0 128)");
  });
});
