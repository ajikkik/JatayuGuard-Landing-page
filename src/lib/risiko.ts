/**
 * Logika Batik Risk Index.
 *
 * Murni, tanpa dependensi UI — supaya bisa diuji dan dipakai ulang.
 * Ambang mengacu ke proposal §1: kondisi atmosfer standar pengujian tekstil
 * berada di RH 65% dan suhu 20°C. Penyimpangan berkepanjangan dari titik ini
 * mempercepat kerusakan serat serta memudarkan warna.
 */

export const RENTANG = {
  suhu: { min: 15, max: 40, ideal: 20, toleransi: 3, satuan: "°C", step: 0.5 },
  rh: { min: 30, max: 95, ideal: 65, toleransi: 5, satuan: "% RH", step: 1 },
} as const;

/** Nilai awal demo — sedikit di luar ideal, tapi masih AMAN. */
export const AWAL = { suhu: 24, rh: 72 } as const;

export type Status = "aman" | "waspada" | "bahaya";

export type HasilRisiko = {
  /** 0–100 */
  indeks: number;
  status: Status;
  label: string;
  /** Variabel yang paling menyumbang risiko saat ini. */
  faktor: "suhu" | "rh" | null;
  /** Penjelasan + arah tindakan. */
  catatan: string;
};

const jepit = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

/**
 * Skor 0–1 per variabel: nol selama masih di dalam pita toleransi, lalu naik
 * linear sampai penuh di ujung rentang.
 */
function skor(nilai: number, ideal: number, toleransi: number, jangkau: number) {
  const simpangan = Math.abs(nilai - ideal);
  return jepit((simpangan - toleransi) / jangkau, 0, 1);
}

export function hitungRisiko(suhu: number, rh: number): HasilRisiko {
  const sSuhu = skor(suhu, RENTANG.suhu.ideal, RENTANG.suhu.toleransi, 15);
  const sRh = skor(rh, RENTANG.rh.ideal, RENTANG.rh.toleransi, 25);

  /* RH diberi bobot lebih besar: serat alami bersifat higroskopis dan sangat
     dipengaruhi kelembaban relatif (proposal §1). */
  const indeks = Math.round((sRh * 0.55 + sSuhu * 0.45) * 100);

  const status: Status = indeks >= 60 ? "bahaya" : indeks >= 25 ? "waspada" : "aman";

  const label =
    status === "aman" ? "AMAN" : status === "waspada" ? "WASPADA" : "BAHAYA";

  /* Faktor dominan menentukan catatan — pengguna dapat arah tindakan,
     bukan cuma vonis angka. */
  let faktor: HasilRisiko["faktor"] = null;
  if (sRh > 0 || sSuhu > 0) faktor = sRh >= sSuhu ? "rh" : "suhu";

  /* Nada catatan mengikuti status. Di kondisi AMAN, penyimpangan kecil tidak
     boleh dibingkai sebagai ancaman — itu membuat indikator kehilangan arti. */
  let catatan: string;
  if (status === "aman") {
    catatan =
      faktor === null
        ? "Kondisi ruang berada tepat di sekitar ambang acuan pengujian tekstil. Serat dan warna stabil."
        : "Sedikit di luar ambang acuan, namun masih aman untuk penyimpanan jangka panjang. Cukup dipantau, belum perlu tindakan.";
  } else if (faktor === "rh") {
    const arah =
      rh > RENTANG.rh.ideal
        ? "Kelembaban di atas ambang. Serat menyerap uap air berlebih, sehingga muncul risiko jamur, noda, dan warna merembes."
        : "Udara terlalu kering. Serat kehilangan kelembaban alaminya, menjadi rapuh dan mudah patah saat dilipat.";
    const tindakan =
      status === "bahaya"
        ? rh > RENTANG.rh.ideal
          ? " Nyalakan dehumidifier atau pindahkan koleksi sekarang."
          : " Naikkan kelembaban ruang sekarang."
        : "";
    catatan = arah + tindakan;
  } else {
    const arah =
      suhu > RENTANG.suhu.ideal
        ? "Suhu di atas ambang. Reaksi kimia dalam serat dipercepat, sehingga warna lebih cepat pudar."
        : "Suhu di bawah ambang acuan. Pantau bersamaan dengan kelembaban, karena udara dingin cenderung menahan uap air.";
    const tindakan =
      status === "bahaya" && suhu > RENTANG.suhu.ideal
        ? " Turunkan suhu ruang penyimpanan sekarang."
        : "";
    catatan = arah + tindakan;
  }

  return { indeks, status, label, faktor, catatan };
}

/* ---------------------------------------------------------------------------
   Warna per status.
   Catatan keputusan: brief hanya mengunci dua kutub untuk demo —
   Lumut (AMAN) dan Soga (BAHAYA). Status tengah WASPADA TIDAK memakai Prada,
   karena Prada terkunci untuk CTA & angka penting. WASPADA memakai Soga versi
   terang, jadi eskalasi warna tetap dalam satu keluarga: Lumut → Soga terang →
   Soga penuh.
   --------------------------------------------------------------------------- */

export const WARNA = {
  /** Untuk fill & stroke motif. */
  motif: { aman: "#3D6B4F", bahaya: "#8B3A2B" },
  /** Untuk teks di atas Indigo/Malam — varian kontras-aman. */
  teks: { aman: "#6FA97F", waspada: "#C96A52", bahaya: "#C96A52" },
  /** Warna dasar kain, bergeser sedikit menghangat saat risiko naik. */
  kain: { aman: "#F2E8D8", bahaya: "#DFC6B8" },
} as const;

/** Interpolasi dua warna hex. */
export function campurHex(dari: string, ke: string, t: number) {
  const p = jepit(t, 0, 1);
  const a = parseInt(dari.slice(1), 16);
  const b = parseInt(ke.slice(1), 16);
  const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * p);
  const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * p);
  const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * p);
  return `rgb(${r} ${g} ${bl})`;
}
