/**
 * Siluet gunungan (kayon) — custom, terinspirasi kayon asli.
 * Lancip, tidak simetris sempurna kiri-kanan, ada ukiran halus di permukaan.
 * Tepi dilapis garis sirkuit PCB tipis (elemen dari logo JatayuGuard) supaya
 * sejak detik pertama terbaca "penjaga budaya + teknologi", bukan wayang generik.
 *
 * Fase 1: STATE 3 (settle) statis sebagai vignette tepi.
 * Animasi 3-state (Load → Ritual → Settle) menyusul di Fase 4.
 */
export function Gunungan({
  sisi,
  className = "",
  gambar,
}: {
  sisi: "kiri" | "kanan";
  className?: string;
  /** PNG/SVG dari public/aset. Kalau null, siluet SVG di bawah jadi penggantinya. */
  gambar?: string | null;
}) {
  if (gambar) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={gambar}
        alt=""
        aria-hidden="true"
        /* Dimensi asli berkas (900×1125). Ukuran tampilnya tetap diatur
           className; ini murni supaya browser tahu rasionya sebelum berkas
           turun, jadi tidak ada pergeseran layout di hero.
           Sengaja TIDAK lazy: gunungan justru elemen hero paling awal, dan
           preload yang dipasang Next.js untuknya memang diinginkan. */
        width={900}
        height={1125}
        decoding="async"
        className={className}
        /* Sisi kanan dicerminkan. Transform ada di <img>, bukan di pembungkus,
           supaya tidak bertabrakan dengan transform yang digarap anime.js. */
        style={sisi === "kanan" ? { transform: "scaleX(-1)" } : undefined}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 200 600"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={sisi === "kanan" ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* Badan kayon */}
      <path
        d="M100 8
           C 113 60, 129 92, 131 140
           C 133 186, 118 210, 122 252
           C 126 300, 149 330, 153 386
           C 157 448, 132 494, 138 546
           C 141 574, 150 588, 157 598
           L 43 598
           C 50 588, 59 574, 62 546
           C 68 494, 43 448, 47 386
           C 51 330, 74 300, 78 252
           C 82 210, 67 186, 69 140
           C 71 92, 87 60, 100 8 Z"
        fill="var(--color-malam)"
        stroke="var(--color-prada)"
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />

      {/* Garis sirkuit PCB mengikuti tepi dalam */}
      <g
        fill="none"
        stroke="var(--color-prada)"
        strokeOpacity="0.5"
        strokeWidth="0.9"
      >
        <path
          d="M100 30
             C 110 74, 120 100, 121 142
             C 123 186, 109 212, 112 252
             C 116 302, 138 332, 142 388
             C 146 448, 123 496, 128 548"
        />
        {/* Cabang sirkuit — trace bersudut khas PCB */}
        <path d="M121 142 L104 142 L104 122" />
        <path d="M112 252 L94 252 L94 232" />
        <path d="M142 388 L162 388 L162 366" />
        <path d="M128 548 L108 548 L108 528" />
      </g>

      {/* Via / solder pad */}
      <g fill="var(--color-prada)" fillOpacity="0.75">
        <circle cx="104" cy="122" r="2.6" />
        <circle cx="94" cy="232" r="2.6" />
        <circle cx="162" cy="366" r="2.6" />
        <circle cx="108" cy="528" r="2.6" />
      </g>

      {/* Ukiran halus di permukaan */}
      <g
        fill="none"
        stroke="var(--color-mori)"
        strokeOpacity="0.13"
        strokeWidth="0.8"
      >
        <path d="M100 84 C 92 130, 92 178, 100 222" />
        <path d="M100 262 C 90 316, 90 372, 100 424" />
        <path d="M100 452 C 92 498, 92 542, 100 580" />
        <path d="M84 168 L116 168" />
        <path d="M80 344 L120 344" />
        <path d="M86 512 L114 512" />
      </g>
    </svg>
  );
}
