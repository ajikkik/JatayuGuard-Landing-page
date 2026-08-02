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
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-36">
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

        {/* Metrik utama */}
        <Ungkap sebagai="dl" berurut className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {VALIDASI.metrik.map((m) => (
            <div key={m.label} className="border-t border-garis-terang pt-6">
              <dd className="font-mono text-5xl text-prada tabular-nums lg:text-6xl">
                {m.angka}
                <span className="text-2xl text-malam-redup">{m.dari}</span>
              </dd>
              <dt className="mt-4 font-medium text-malam">{m.label}</dt>
              <p className="mt-2 text-sm text-malam-redup">{m.keterangan}</p>
            </div>
          ))}
        </Ungkap>

        {/* Validasi ahli — satu kutipan diangkat, bukan dua kartu setara.
            Kutipan terkuat pantas dibaca sebagai pernyataan, bukan sebagai
            salah satu dari dua kotak yang saling melemahkan. */}
        <Ungkap className="mt-20 max-w-3xl">
          <h3 className="font-mono text-xs tracking-[0.18em] text-malam-redup uppercase">
            {VALIDASI.narasumberUnggulan.judul}
          </h3>
          <div className="mt-7 border-l-2 border-prada pl-7 sm:pl-9">
            <blockquote className="font-display text-2xl text-pretty text-malam sm:text-3xl">
              &ldquo;{VALIDASI.narasumberUnggulan.catatan}&rdquo;
            </blockquote>
            <p className="mt-6 text-sm font-medium text-malam">
              {VALIDASI.narasumberUnggulan.nama}
            </p>
            <p className="mt-0.5 text-xs text-malam-redup">
              {VALIDASI.narasumberUnggulan.jabatan}
            </p>
          </div>
        </Ungkap>

        <Ungkap className="mt-12 max-w-2xl">
          <h3 className="font-mono text-xs tracking-[0.18em] text-malam-redup uppercase">
            {VALIDASI.masukan.judul}
          </h3>
          <p className="mt-5 text-sm text-pretty text-malam-redup">
            &ldquo;{VALIDASI.masukan.catatan}&rdquo;
          </p>
          <p className="mt-3 text-xs text-malam-redup">
            <span className="font-medium text-malam">{VALIDASI.masukan.nama}</span>
            {" · "}
            {VALIDASI.masukan.jabatan}
          </p>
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
