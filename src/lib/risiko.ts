/**
 * Batik Risk Index (BRI), Persamaan (1)-(4) artikel FIKSI 2026.
 *
 * Skor bertingkat, bukan linear: tiap variabel menyumbang 0, sebagian, atau
 * penuh bobotnya (suhu 30, kelembapan 35, UV 35) terhadap ambang per lemari.
 * UV berbobot setara kelembapan karena pudar akibat UV tidak bisa dipulihkan.
 *
 * Fungsi murni tanpa impor React, supaya `node --test` bisa mengujinya langsung.
 */

export type Ambang = { suhu: number; rh: number; uv: number };
export type Bacaan = { suhu: number; rh: number; uv: number };
export type Status = "aman" | "waspada" | "bahaya";
export type Faktor = keyof Bacaan;

/** Ambang bawaan, disesuaikan dengan iklim Yogyakarta. Bisa diubah per perangkat. */
export const AMBANG_BAWAAN: Ambang = { suhu: 30, rh: 70, uv: 2 };

export function skorSuhu(t: number, tMax: number): 0 | 15 | 30 {
  if (t > tMax) return 30;
  if (t > tMax - 2) return 15;
  return 0;
}

export function skorRh(h: number, hMax: number): 0 | 18 | 35 {
  if (h > hMax) return 35;
  if (h > hMax - 5) return 18;
  return 0;
}

export function skorUv(u: number, uMax: number): 0 | 18 | 35 {
  if (u >= uMax) return 35;
  if (u >= uMax / 2) return 18;
  return 0;
}

export function statusDari(nilai: number): Status {
  if (nilai >= 70) return "bahaya";
  if (nilai >= 35) return "waspada";
  return "aman";
}

/* Urutan saat skor seri: kelembapan dulu (paling sering jadi masalah di
   lemari tropis), lalu UV (tidak bisa dipulihkan), lalu suhu. */
const URUTAN_DOMINAN: Faktor[] = ["rh", "uv", "suhu"];

export function hitungBri(baca: Bacaan, ambang: Ambang = AMBANG_BAWAAN) {
  const skor = {
    suhu: skorSuhu(baca.suhu, ambang.suhu),
    rh: skorRh(baca.rh, ambang.rh),
    uv: skorUv(baca.uv, ambang.uv),
  };
  const nilai = skor.suhu + skor.rh + skor.uv;

  let dominan: Faktor | null = null;
  for (const f of URUTAN_DOMINAN) {
    if (skor[f] > 0 && (dominan === null || skor[f] > skor[dominan])) dominan = f;
  }

  return { nilai, status: statusDari(nilai), skor, dominan };
}
