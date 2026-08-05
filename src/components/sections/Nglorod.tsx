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
          Yang tetap dihapus: tagline mono di antara paragraf dan CTA.

          EMPAT elemen, tidak lebih: eyebrow, judul, paragraf, tombol. Trust
          marker sengaja dipindah KELUAR dari blok ini (lihat di bawah).
          Sebelumnya ia elemen kelima di dalam tinggi 100dvh, dan hasilnya
          terukur: di layar 1536×674 blok hero setinggi 709px, jadi tombol dan
          pil kredibilitas terdorong keluar viewport. Hero yang menuntut scroll
          untuk menemukan tombolnya sendiri kehilangan alasan keberadaannya. */}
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
      </div>

      {/* Trust marker — tetap di paruh atas halaman (brief §2: audiens
          institusional butuh sinyal kredibilitas cepat), tapi sebagai pita
          sendiri TEPAT di bawah hero, bukan elemen kelima di dalamnya.

          Pil berbingkai diganti satu baris teks biasa dengan pemisah tipis.
          Tiga kapsul mono berjajar terbaca sebagai badge template; isinya
          sendiri sudah cukup kuat tanpa bungkus. */}
      <div className="relative border-t border-garis-gelap">
        <ul className="mx-auto flex max-w-3xl flex-col items-center gap-x-8 gap-y-2 px-5 py-5 text-center text-sm text-mori-redup sm:flex-row sm:justify-center sm:px-8">
          {HERO.trust.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
