import type { Metadata } from "next";
import { DownloadSimpleIcon, InfoIcon } from "@phosphor-icons/react/dist/ssr";
import { Tombol } from "@/components/Tombol";
import { BAB_PANDUAN, META, PANDUAN, type BlokPanduan } from "@/lib/konten";
import { CTA, PANDUAN_PDF } from "@/lib/site";

export const metadata: Metadata = {
  title: META.panduan.title,
  description: META.panduan.description,
  alternates: { canonical: "/panduan" },
};

/** Buku panduan versi web (17 bab) + unduhan PDF. Isi di konten.ts. */
export default function Panduan() {
  return (
    <div className="wadah pt-12 pb-20 md:pt-16 md:pb-28">
      <h1 className="judul-1">{PANDUAN.judul}</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-tinta-redup">{PANDUAN.pengantar}</p>
      <a
        href={PANDUAN_PDF}
        download
        className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-tombol border-[1.5px] border-garis-input px-5 font-semibold transition-colors duration-150 hover:border-tinta"
      >
        <DownloadSimpleIcon size={20} aria-hidden="true" className="text-nila" />
        {PANDUAN.unduh}
        <span className="text-sm font-normal text-tinta-redup">{PANDUAN.unduhKeterangan}</span>
      </a>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <nav aria-label="Daftar isi panduan" className="lg:col-span-4">
          <ol className="grid gap-x-6 text-[0.9375rem] sm:grid-cols-2 lg:sticky lg:top-24 lg:grid-cols-1">
            {BAB_PANDUAN.map((b, i) => (
              <li key={b.id} className="border-b border-garis">
                <a href={`#${b.id}`} className="flex min-h-11 items-center gap-3 font-medium hover:text-nila">
                  <span className="w-6 shrink-0 font-mono text-sm tabular-nums text-tinta-redup">{i + 1}</span>
                  {b.judul}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid gap-16 lg:col-span-8">
          {BAB_PANDUAN.map((b, i) => (
            <section key={b.id} id={b.id} aria-labelledby={`${b.id}-judul`} className="scroll-mt-24">
              <p className="font-mono text-sm text-tinta-redup">Bab {i + 1}</p>
              <h2 id={`${b.id}-judul`} className="mt-1 text-2xl font-bold md:text-3xl">
                {b.judul}
              </h2>
              <div className="mt-6 grid max-w-[65ch] gap-6">
                {b.blok.map((blok, j) => (
                  <Blok key={j} blok={blok} />
                ))}
              </div>
            </section>
          ))}

          <div className="border-t border-garis pt-8">
            <p className="text-tinta-redup">{PANDUAN.bantuan}</p>
            <Tombol href={CTA.whatsapp.href} varian="sekunder" className="mt-4">
              {CTA.whatsapp.label}
            </Tombol>
          </div>
        </div>
      </div>
    </div>
  );
}

function Blok({ blok }: { blok: BlokPanduan }) {
  switch (blok.jenis) {
    case "teks":
      return <p>{blok.teks}</p>;

    case "catatan":
      return (
        <p className="flex gap-3 rounded-kartu bg-kain-2 p-4 text-[0.9375rem]">
          <InfoIcon size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-nila" />
          <span>{blok.teks}</span>
        </p>
      );

    case "langkah":
      return (
        <div>
          {blok.judul && <h3 className="mb-3 font-semibold">{blok.judul}</h3>}
          <ol className="grid gap-3">
            {blok.daftar.map((d, i) => (
              <li key={d} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-7 shrink-0 items-center justify-center rounded-full bg-nila text-sm font-semibold text-di-atas-nila"
                >
                  {i + 1}
                </span>
                <span className="pt-0.5">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      );

    case "daftar":
      return (
        <div>
          {blok.judul && <h3 className="mb-2 font-semibold">{blok.judul}</h3>}
          <ul className="grid list-disc gap-1.5 pl-5 marker:text-nila">
            {blok.daftar.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      );

    case "tabel":
      return (
        <div>
          {blok.judul && <h3 className="mb-2 font-semibold">{blok.judul}</h3>}
          <dl className="divide-y divide-garis border-y border-garis">
            {blok.baris.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr] sm:gap-4">
                <dt className={blok.mono ? "font-mono text-[0.9375rem] font-medium" : "font-medium"}>{k}</dt>
                <dd className="text-tinta-redup">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
  }
}
