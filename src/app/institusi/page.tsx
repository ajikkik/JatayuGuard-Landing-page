import type { Metadata } from "next";
import Image from "next/image";
import { FileTextIcon } from "@phosphor-icons/react/dist/ssr";
import { FormulirPenawaran } from "@/components/FormulirPenawaran";
import { KartuHarga } from "@/components/KartuHarga";
import { RakLemari } from "@/components/RakLemari";
import { Tombol } from "@/components/Tombol";
import fotoPemasangan from "@/gambar/pemasangan.webp";
import fotoRekaman from "@/gambar/rekaman-rh.webp";
import { INSTITUSI, META } from "@/lib/konten";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: META.institusi.title,
  description: META.institusi.description,
  alternates: { canonical: "/institusi" },
};

export default function Institusi() {
  const { alur, studi, dokumen, formulir } = INSTITUSI;

  return (
    <>
      <header className="wadah pt-12 pb-14 md:pt-16">
        <h1 className="judul-1 max-w-[22ch]">{INSTITUSI.judul}</h1>
        <p className="mt-5 max-w-[58ch] text-lg text-tinta-redup">{INSTITUSI.pengantar}</p>
        <Tombol href="#penawaran" className="mt-8">
          {CTA.penawaran.label}
        </Tombol>
      </header>

      <section aria-label="Paket" className="wadah pb-20 md:pb-28">
        <KartuHarga />
      </section>

      <section className="border-t border-garis py-20 md:py-28">
        <div className="wadah">
          <h2 className="judul-2">{alur.judul}</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {alur.langkah.map((l, i) => (
              <li key={l.nama} data-muncul className="border-t-2 border-nila pt-5">
                <h3 className="text-lg font-semibold">
                  <span className="sr-only">{i + 1}. </span>
                  {l.nama}
                </h3>
                <p className="mt-1.5 text-tinta-redup">{l.teks}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-kain-2 py-20 md:py-28">
        <div className="wadah">
          <h2 className="judul-2 max-w-[24ch]">{studi.judul}</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <Image
              src={fotoPemasangan}
              alt={studi.altPemasangan}
              placeholder="blur"
              sizes="(min-width: 1024px) 640px, 100vw"
              className="aspect-video w-full rounded-kartu object-cover lg:col-span-7"
            />
            <div className="lg:col-span-5">
              <p className="text-lg">{studi.isi}</p>
              <p className="mt-5 text-tinta-redup">{studi.standar}</p>
            </div>
          </div>
          <div className="mt-10">
            <RakLemari />
          </div>
          <figure className="mt-10">
            <Image
              src={fotoRekaman}
              alt={studi.altRekaman}
              sizes="(min-width: 1024px) 929px, 100vw"
              className="w-full max-w-[929px] rounded-kartu"
            />
            <figcaption className="mt-3 text-sm text-tinta-redup">{studi.rekaman}</figcaption>
          </figure>
        </div>
      </section>

      <section className="wadah grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="judul-2">{dokumen.judul}</h2>
          <ul className="mt-8 grid gap-4">
            {dokumen.daftar.map((d) => (
              <li key={d} className="flex gap-3">
                <FileTextIcon size={24} aria-hidden="true" className="shrink-0 text-nila" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-tinta-redup">{dokumen.cara}</p>
        </div>

        <div id="penawaran" className="lg:col-span-7">
          <h2 className="judul-2">{formulir.judul}</h2>
          <p className="mt-4 text-tinta-redup">{formulir.isi}</p>
          <div className="mt-8">
            <FormulirPenawaran />
          </div>
        </div>
      </section>
    </>
  );
}
