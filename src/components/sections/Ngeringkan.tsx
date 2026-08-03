import { VALIDASI } from "@/lib/content";
import { CTA } from "@/lib/site";
import { CtaSekunderTerang } from "@/components/ui/Cta";
import { Ungkap } from "@/components/Ungkap";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * NGERINGKAN — Validasi.
 * Angka besar IBM Plex Mono, minimalis — bukan chart ramai (konsep §7).
 * Background sudah beralih ke Mori: kain "jadi bersih", proses selesai.
 *
 * CTA sekunder diulang di akhir section ini (brief §6.2) supaya pengunjung
 * institusional yang sudah convinced tidak dipaksa scroll sampai Dadi.
 */
export function Ngeringkan() {
  return (
    <section
      id="ngeringkan"
      aria-labelledby="ngeringkan-judul"
      className="tekstur-ngeringkan bg-mori text-malam"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <Ungkap className="max-w-2xl">
          <Eyebrow terang>{VALIDASI.eyebrow}</Eyebrow>
          <h2
            id="ngeringkan-judul"
            className="font-display mt-7 text-3xl font-semibold text-balance text-malam sm:text-4xl lg:text-5xl"
          >
            {VALIDASI.judul}{" "}
            <span className="text-soga">{VALIDASI.judulAksen}</span>
          </h2>
          <p className="mt-6 text-pretty text-malam-redup">
            {VALIDASI.deskripsi}
          </p>
        </Ungkap>

        {/* Metrik utama — angka memimpin section ini.
            text-prada-gelap, BUKAN text-prada: di atas Mori, Prada asli hanya
            2.01:1. Ketiga angka ini justru yang paling besar di halaman. */}
        <Ungkap sebagai="dl" berurut className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {VALIDASI.metrik.map((m) => (
            <div key={m.label} className="border-t border-garis-terang pt-6">
              <dd className="font-mono text-5xl text-prada-gelap tabular-nums lg:text-6xl">
                {m.angka}
                <span className="text-2xl text-malam-redup">{m.dari}</span>
              </dd>
              <dt className="mt-4 font-medium text-malam">{m.label}</dt>
              <p className="mt-2 text-sm text-malam-redup">{m.keterangan}</p>
            </div>
          ))}
        </Ungkap>

        {/* Selisih penyebut (57 vs 59) disebut sendiri, bukan dibiarkan
            ditemukan pembaca. */}
        <Ungkap className="mt-6">
          <p className="max-w-2xl text-xs text-malam-redup">
            {VALIDASI.catatanMetrik}
          </p>
        </Ungkap>

        {/* Masukan penguji — DIJAWAB, bukan digantung.
            Sebelumnya kritik "sensor cahaya kurang akurat" jadi kutipan
            terbesar di section ini dan justru menanam keraguan di titik
            keputusan. Sekarang tiap catatan berpasangan dengan tanggapannya. */}
        <Ungkap className="mt-20 max-w-3xl">
          <h3 className="font-mono text-xs tracking-[0.18em] text-malam-redup uppercase">
            {VALIDASI.masukan.judul}
          </h3>
          <p className="mt-5 text-pretty text-malam-redup">
            {VALIDASI.masukan.keterangan}
          </p>
        </Ungkap>

        <Ungkap berurut className="mt-10 grid max-w-4xl gap-8 md:grid-cols-2">
          {VALIDASI.masukan.daftar.map((m) => (
            <div key={m.nama} className="border-t border-garis-terang pt-7">
              <blockquote className="border-l-2 border-garis-terang pl-5 text-pretty text-malam">
                &ldquo;{m.catatan}&rdquo;
              </blockquote>
              <p className="mt-4 pl-5 text-xs text-malam-redup">
                <span className="font-medium text-malam">{m.nama}</span>
                {" · "}
                {m.jabatan}
              </p>

              <div className="mt-6 border-l-2 border-prada-gelap pl-5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-malam-redup uppercase">
                  Tanggapan kami
                </p>
                <p className="mt-2 text-sm text-pretty text-malam-redup">
                  {m.tanggapan}
                </p>
              </div>
            </div>
          ))}
        </Ungkap>

        <Ungkap className="mt-14">
          <CtaSekunderTerang
            href={CTA.institusi.href}
            target="_blank"
            rel="noopener noreferrer"
            ukuran="besar"
          >
            Diskusi kerja sama institusional
          </CtaSekunderTerang>
        </Ungkap>
      </div>
    </section>
  );
}
