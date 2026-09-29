import type { Metadata } from "next";
import Image from "next/image";
import { FormulirPreorder } from "@/components/FormulirPreorder";
import { KartuHarga } from "@/components/KartuHarga";
import { TanyaJawab } from "@/components/TanyaJawab";
import { Tombol } from "@/components/Tombol";
import fotoUnit from "@/gambar/unit-meja.webp";
import { META, PERANGKAT, PREORDER, TANYA } from "@/lib/konten";
import { CTA, HARGA, WA_BUKTI, rupiah } from "@/lib/site";

export const metadata: Metadata = {
  title: META.preorder.title,
  description: META.preorder.description,
  alternates: { canonical: "/pre-order" },
};

/* Pertanyaan yang relevan saat memesan (ditandai `pesan: true` di konten.ts). */
const TANYA_PESAN = TANYA.daftar.filter((d) => d.pesan);

export default function Preorder() {
  return (
    <>
      <header className="wadah grid items-center gap-10 pt-12 pb-14 md:pt-16 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h1 className="judul-1">{PREORDER.judul}</h1>
          <p className="mt-5 text-lg text-tinta-redup">
            {PREORDER.pengantar} <strong className="font-semibold text-tinta">{rupiah(HARGA.dp)}</strong> per unit.
          </p>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2">
            {PREORDER.alur.map((l, i) => (
              <li key={l.nama} className="border-t-2 border-nila pt-4">
                <h2 className="font-semibold">
                  <span className="sr-only">{i + 1}. </span>
                  {l.nama}
                </h2>
                <p className="mt-1 text-tinta-redup">{l.teks}</p>
              </li>
            ))}
          </ol>
        </div>
        <Image
          src={fotoUnit}
          alt={PERANGKAT.altFoto}
          placeholder="blur"
          loading="eager"
          sizes="(min-width: 1024px) 400px, 100vw"
          className="hidden aspect-[4/5] w-full rounded-kartu object-cover lg:block"
        />
      </header>

      <section aria-label="Harga" className="wadah pb-20 md:pb-28">
        <KartuHarga hrefPreorder="#formulir" />
      </section>

      <section id="formulir" className="bg-kain-2 py-20 md:py-28">
        <div className="wadah grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="judul-2">{PREORDER.formJudul}</h2>
            <div className="mt-8">
              <FormulirPreorder />
            </div>
          </div>
          <div className="grid content-start gap-10 lg:col-span-4">
            <div>
              <p className="font-semibold">{PREORDER.kirimBukti}</p>
              <Tombol href={WA_BUKTI} className="mt-4">
                {CTA.whatsapp.label}
              </Tombol>
            </div>
            <div>
              <h3 className="font-semibold">{PREORDER.ketentuan.judul}</h3>
              <ul className="mt-3 grid list-disc gap-2 pl-5 text-[0.9375rem] text-tinta-redup marker:text-nila">
                {PREORDER.ketentuan.daftar.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-tinta-redup">{PREORDER.ketentuan.lengkap}</p>
            </div>
            <TanyaJawab daftar={TANYA_PESAN} />
          </div>
        </div>
      </section>
    </>
  );
}
