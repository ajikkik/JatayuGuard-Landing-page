import { MASALAH } from "@/lib/content";
import { Ungkap } from "@/components/Ungkap";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * NYANTING — Masalah.
 * Dua kolom: teks presisi kiri (statistik, IBM Plex Mono), visual garis canting
 * kanan. Mobile: stack teks dulu baru visual (konsep §9) — konten utama terbaca
 * duluan tanpa scroll panjang.
 *
 * Soga hadir tipis sebagai aksen "retak" mengikuti narasi kerusakan. Sebagai
 * teks di atas Malam, Soga wajib pakai varian -terang (kontras 4.90:1).
 */
export function Nyanting() {
  return (
    <section
      id="nyanting"
      aria-labelledby="nyanting-judul"
      className="tekstur-nyanting bg-malam-soga"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Kolom teks — selalu lebih dulu di DOM */}
          <Ungkap>
            <Eyebrow>{MASALAH.eyebrow}</Eyebrow>

            <h2
              id="nyanting-judul"
              className="font-display mt-7 text-3xl font-semibold text-balance text-mori sm:text-4xl lg:text-5xl"
            >
              {/* Judul polos, tanpa klausa berwarna aksen.
                  Rumus "kalimat + klausa Prada/Soga" dipakai di KELIMA section
                  sebelumnya (EVALUASI §2.3). Sekali itu penekanan; lima kali
                  itu rumus, dan rumus terlihat. Aksen sekarang disisakan untuk
                  hero saja — satu-satunya judul yang memang perlu menahan mata
                  lebih lama. Di sini hierarki dibawa ukuran dan ruang. */}
              {MASALAH.judul} {MASALAH.judulAksen}
            </h2>

            <p className="mt-6 max-w-lg text-pretty text-mori-redup">
              {MASALAH.deskripsi}
            </p>

            <Ungkap sebagai="dl" berurut className="mt-12 space-y-8">
              {MASALAH.statistik.map((stat) => (
                <div
                  key={stat.angka}
                  className="border-l border-garis-gelap pl-5"
                >
                  <dt className="font-mono text-2xl text-mori sm:text-3xl">
                    {stat.angka}
                    <span className="ml-2 text-sm text-mori-redup">
                      {stat.satuan}
                    </span>
                  </dt>
                  <dd className="mt-1.5 max-w-sm text-sm text-mori-redup">
                    {stat.keterangan}
                  </dd>
                </div>
              ))}
            </Ungkap>
          </Ungkap>

          {/* Kolom visual — ambang kerusakan + garis canting.

              flex-col + mt-auto pada SVG: kolom kanan lebih pendek daripada
              kolom kiri (yang menampung tiga statistik), dan `lg:pt-16` di
              sini menambah selisihnya lagi. Akibatnya ada rongga mati hampir
              setinggi satu layar di kanan bawah section. Dengan SVG didorong
              ke dasar kolom, rongga itu terisi dan garis canting justru
              berakhir sejajar dengan statistik terakhir di kiri. */}
          <Ungkap className="lg:flex lg:flex-col lg:pt-16">
            <div className="kaca-gelap rounded-kartu p-6 sm:p-8">
              {/* Sans, bukan mono. Mono dipesan untuk DATA — dan di kartu ini
                  data-nya adalah dua angka besar tepat di bawahnya. Judulnya
                  ikut mono justru melemahkan penanda itu. */}
              <h3 className="text-sm font-medium text-mori-redup">
                {MASALAH.ambang.judul}
              </h3>

              <dl className="mt-7 flex gap-10">
                {MASALAH.ambang.nilai.map((n) => (
                  <div key={n.label}>
                    <dd className="font-mono text-4xl text-prada sm:text-5xl">
                      {n.nilai}
                      <span className="ml-1 text-lg text-mori-redup">
                        {n.satuan}
                      </span>
                    </dd>
                    <dt className="mt-2 text-xs text-mori-redup">{n.label}</dt>
                  </div>
                ))}
              </dl>

              <p className="mt-7 border-t border-garis-gelap pt-6 text-sm text-mori-redup">
                {MASALAH.ambang.keterangan}
              </p>
            </div>

            {/* Garis canting — presisi menurun jadi "retak" (Soga sebagai
                stroke dekoratif, bukan teks) */}
            <svg
              viewBox="0 0 420 200"
              aria-hidden="true"
              className="mt-10 w-full lg:mt-auto lg:pt-10"
            >
              <g
                fill="none"
                stroke="var(--color-mori)"
                strokeOpacity="0.22"
                strokeWidth="1"
              >
                {Array.from({ length: 7 }, (_, i) => (
                  <path
                    key={i}
                    d={`M0 ${18 + i * 26} C 105 ${8 + i * 26}, 210 ${28 + i * 26}, 420 ${18 + i * 26}`}
                  />
                ))}
              </g>
              {/* Retak menjalar */}
              <g
                fill="none"
                stroke="var(--color-soga)"
                strokeWidth="1.4"
                strokeLinecap="round"
              >
                <path d="M282 6 L268 62 L296 78 L276 132 L302 156 L288 196" />
                <path d="M268 62 L232 74" />
                <path d="M276 132 L246 148" />
                <path d="M296 78 L330 88" />
              </g>
            </svg>
          </Ungkap>
        </div>
      </div>
    </section>
  );
}
