import { HERO } from "@/lib/content";
import { CTA } from "@/lib/site";
import { bacaAset } from "@/lib/aset";
import { RitualGunungan } from "@/components/RitualGunungan";
import { CtaPrimer, CtaSekunderGelap } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * NGLOROD — Hero.
 * Gunungan mengapit headline sebagai vignette tepi kiri-kanan (State 3).
 * Trust marker sengaja muncul di sini, bukan ditunda sampai section Ngeringkan
 * (brief §2 & §4.1) — audiens institusional butuh sinyal kredibilitas cepat.
 */
export function Nglorod() {
  const aset = bacaAset();

  return (
    <section
      id="nglorod"
      aria-labelledby="nglorod-judul"
      className="tekstur-nglorod relative overflow-hidden bg-malam"
    >
      <RitualGunungan gambar={aset.gunungan} />

      {/* Simetris — pilihan pemilik produk. Dua kayon mengapit kiri-kanan,
          jadi sumbu tengah memang punya alasan struktural di sini.
          Yang tetap dihapus: tagline mono di antara paragraf dan CTA. */}
      <div className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-3xl flex-col justify-center px-5 py-20 text-center sm:px-8 sm:py-28">
        <div className="flex justify-center">
          <Eyebrow>{HERO.eyebrow}</Eyebrow>
        </div>

        <h1
          id="nglorod-judul"
          className="font-display mt-8 text-4xl font-semibold text-balance text-mori sm:text-5xl lg:text-6xl"
        >
          {HERO.judul}{" "}
          <span className="text-prada">{HERO.judulAksen}</span>
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-base text-pretty text-mori-redup sm:text-lg">
          {HERO.deskripsi}
        </p>

        {/* Tagline mono dihapus dari sini: ia menyela jalan dari masalah ke
            tindakan dan mengulang janji yang sudah dibawa headline.
            Tempatnya di footer, dan di sana ia memang sudah ada. */}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CtaPrimer
            href={CTA.beli.href}
            target="_blank"
            rel="noopener noreferrer"
            ukuran="besar"
            className="w-full sm:w-auto"
          >
            {CTA.beli.label}
          </CtaPrimer>
          <CtaSekunderGelap
            href="#nyelup"
            ukuran="besar"
            className="w-full sm:w-auto"
          >
            Lihat cara kerjanya
          </CtaSekunderGelap>
        </div>

        {/* Trust marker — sinyal kredibilitas sebelum scroll */}
        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          {HERO.trust.map((item) => (
            <li
              key={item}
              className="rounded-full border border-garis-gelap px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-mori-redup"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
