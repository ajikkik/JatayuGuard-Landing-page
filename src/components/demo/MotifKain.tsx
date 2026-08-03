/**
 * Panel kain dengan motif parang.
 *
 * Seluruh warna & progres retak dibaca dari CSS custom property yang di-set
 * pada elemen pembungkus (lihat BatikRiskIndex). Artinya loop animasi hanya
 * menyentuh SATU elemen per frame — bukan puluhan node SVG — sehingga drag
 * tetap ringan di laptop biasa dan device low-end (roadmap Fase 2).
 *
 * Retak memakai pathLength="1" supaya stroke-dashoffset bisa diisi progres
 * 0–1 langsung, tanpa perlu mengukur panjang path saat runtime.
 */

/**
 * Jalur retak — halus dan bercabang, diungkap berurutan seiring naiknya indeks.
 * Segmen sengaja pendek-pendek supaya terbaca sebagai serat yang getas, bukan
 * garis petir.
 */
const RETAK = [
  "M94 -8 L90 18 L101 31 L92 52 L104 68 L96 92 L109 112 L100 140 L114 163 L104 190 L117 214 L108 250",
  "M236 -8 L244 20 L231 38 L243 62 L228 84 L240 110 L226 133 L238 160 L224 186 L235 212 L222 250",
  "M22 44 L38 58 L27 76 L44 94 L31 116 L49 136 L36 160 L54 182 L41 208 L57 232",
  "M304 16 L292 40 L307 57 L295 82 L311 102 L298 128 L313 150 L301 178 L315 200",
  "M152 -8 L162 16 L148 32 L160 54 L146 74 L158 96",
  "M62 -8 L52 14 L64 30 L54 50",
] as const;

export function MotifKain({
  className = "",
  gambar,
}: {
  className?: string;
  /** Foto kain asli dari public/aset. Kalau null, motif SVG jadi penggantinya. */
  gambar?: string | null;
}) {
  if (gambar) return <KainFoto gambar={gambar} className={className} />;
  return <KainSvg className={className} />;
}

/**
 * Versi foto: kain asli tetap utuh sebagai dasar, kerusakan ditumpuk di atasnya.
 *
 * Tiga lapisan kerusakan sesuai narasi proposal:
 *  1. warna memudar  → filter saturate turun
 *  2. noda merembes  → lapisan Soga dengan blend multiply
 *  3. serat retak    → path SVG digambar bertahap
 *
 * Foto tidak pernah diwarnai ulang, jadi motif aslinya tetap terbaca di semua
 * kondisi — termasuk saat indeks 100.
 */
function KainFoto({ gambar, className }: { gambar: string; className: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-kartu ${className}`}
      style={{ aspectRatio: "340 / 250" }}
      role="img"
      aria-label="Foto kain batik yang menampilkan simulasi kerusakan mengikuti kondisi ruang penyimpanan"
    >
      {/* Tetap <img> polos, bukan next/image: elemen ini menerima filter CSS
          bervariabel yang di-set 60×/detik oleh anime.js, dan pembungkus
          next/image menambah lapisan yang tidak dibutuhkan di jalur itu.

          TAPI atributnya wajib lengkap. Tanpa loading="lazy", Next.js
          ikut memasang <link rel=preload as=image> untuk berkas ini di
          <head> — 153 KB yang berebut bandwidth dengan LCP hero, padahal
          gambarnya baru terlihat tiga layar di bawah. width/height mencegah
          pergeseran layout sebelum berkasnya turun. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={gambar}
        alt=""
        width={1000}
        height={622}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          filter: "saturate(var(--jenuh, 1)) contrast(var(--kontras, 1))",
        }}
      />

      {/* Noda Soga merembes — multiply menggelapkan area TERANG kain */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: "var(--retak-warna)",
          opacity: "var(--tint, 0)",
          mixBlendMode: "multiply",
        }}
      />

      {/* Pergeseran warna Soga — blend "color" mengganti rona tanpa mengubah
          terang-gelap, jadi motif tetap terbaca utuh. Ini yang membuat
          kerusakan tetap kelihatan pada motif hitam-putih, di mana multiply
          dan saturate tidak berpengaruh pada area gelap. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: "var(--retak-warna)",
          opacity: "var(--warna, 0)",
          mixBlendMode: "color",
        }}
      />

      <svg
        viewBox="0 0 340 250"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <Retak />
      </svg>

      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-kartu ring-1 ring-black/15 ring-inset"
      />
    </div>
  );
}

/** Retak — dipakai bersama oleh versi foto dan versi SVG. */
function Retak() {
  return (
    <g
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ stroke: "var(--retak-warna)" }}
    >
      {RETAK.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength="1"
          strokeDasharray="1"
          strokeWidth={i < 3 ? 0.9 : 0.65}
          style={{
            strokeDashoffset: `var(--retak-${i})`,
            opacity: "var(--retak-op)",
          }}
        />
      ))}
    </g>
  );
}

/** Pengganti sementara selama foto kain belum dikirim. */
function KainSvg({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 340 250"
      role="img"
      aria-label="Visualisasi kain batik bermotif parang yang berubah mengikuti kondisi ruang penyimpanan"
      className={className}
    >
      <defs>
        {/* Satu ubin parang: rantai bilah melengkung + mlinjon di antaranya.
            patternTransform memiringkan seluruh motif — kemiringan diagonal
            adalah ciri utama parang. */}
        <pattern
          id="parang"
          width="27"
          height="38"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-45)"
        >
          {/* Rantai bilah — tulang punggung parang */}
          <path
            d="M7 -6 C 16.5 2, 16.5 12, 7 19 C 16.5 26, 16.5 36, 7 44"
            fill="none"
            strokeWidth="5.5"
            strokeLinecap="round"
            style={{ stroke: "var(--motif)" }}
          />
          {/* Garis pinggir tipis yang mengikuti bilah */}
          <path
            d="M11.5 -6 C 21 2, 21 12, 11.5 19 C 21 26, 21 36, 11.5 44"
            fill="none"
            strokeWidth="0.9"
            strokeOpacity="0.5"
            style={{ stroke: "var(--motif)" }}
          />
          {/* Mlinjon — digambar sebagai bujur sangkar di ruang pattern supaya
              tampil sebagai belah ketupat setelah rotasi -45°. */}
          <rect x="20" y="6" width="4.2" height="4.2" style={{ fill: "var(--motif)" }} />
          <rect x="20" y="25" width="4.2" height="4.2" style={{ fill: "var(--motif)" }} />
        </pattern>

        {/* Serat kain — noise halus supaya panel tidak terbaca sebagai blok datar */}
        <pattern id="serat" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0 L0 4" strokeWidth="1" stroke="#000" strokeOpacity="0.035" />
          <path d="M0 0 L4 0" strokeWidth="1" stroke="#000" strokeOpacity="0.02" />
        </pattern>

        <clipPath id="batas-kain">
          <rect width="340" height="250" rx="2" />
        </clipPath>
      </defs>

      <g clipPath="url(#batas-kain)">
        {/* Dasar kain */}
        <rect width="340" height="250" style={{ fill: "var(--kain)" }} />

        {/* Motif parang — kerapian ikut turun saat risiko naik */}
        <rect
          width="340"
          height="250"
          fill="url(#parang)"
          style={{ opacity: "var(--motif-op)" }}
        />

        <rect width="340" height="250" fill="url(#serat)" />

        {/* Retak — muncul bertahap, digambar dari atas ke bawah */}
        <Retak />

        {/* Bayangan tepi supaya panel terbaca sebagai kain, bukan kotak warna */}
        <rect
          width="340"
          height="250"
          fill="none"
          stroke="#000"
          strokeOpacity="0.12"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
