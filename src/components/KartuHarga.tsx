import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { HARGA_TEKS } from "@/lib/konten";
import { CTA, HARGA, rupiah } from "@/lib/site";
import { Tombol } from "./Tombol";

/**
 * Dua paket, asimetris 7:5. Satuan jadi kartu utama (satu-satunya kartu
 * berbayang di halaman selain panel demo). `hrefPreorder` diganti di halaman
 * /pre-order supaya tombol menuju formulir, bukan memuat ulang halaman.
 */
export function KartuHarga({ hrefPreorder = CTA.preorder.href }: { hrefPreorder?: string }) {
  const { satuan, paket } = HARGA_TEKS;
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <article className="bayang flex flex-col rounded-kartu border-2 border-nila bg-permukaan p-7 sm:p-9 lg:col-span-7">
        <h3 className="text-lg font-semibold">{satuan.nama}</h3>
        <p className="mt-1 text-tinta-redup">{satuan.untuk}</p>
        <p className="mt-6">
          <span className="text-5xl font-extrabold tracking-[-0.03em] tabular-nums">{rupiah(HARGA.satuan)}</span>
          <span className="ml-2 whitespace-nowrap text-tinta-redup">{satuan.satuanHarga}</span>
        </p>
        <Daftar isi={satuan.isi} />
        <Tombol href={hrefPreorder} className="mt-8 self-start">
          {CTA.preorder.label}
        </Tombol>
      </article>

      <article className="flex flex-col rounded-kartu border border-garis bg-kain-2 p-7 sm:p-9 lg:col-span-5">
        <h3 className="text-lg font-semibold">{paket.nama}</h3>
        <p className="mt-1 text-tinta-redup">{paket.untuk}</p>
        <p className="mt-6">
          <span className="text-4xl font-extrabold tracking-[-0.03em] tabular-nums">{rupiah(HARGA.paket)}</span>
          <span className="ml-2 whitespace-nowrap text-tinta-redup">per {HARGA.paketIsi} unit</span>
        </p>
        <p className="mt-1 text-sm text-tinta-redup">
          {rupiah(HARGA.paket / HARGA.paketIsi)} per unit
        </p>
        <Daftar isi={paket.isi} />
        <p className="mt-4 text-sm text-tinta-redup">{paket.wilayah}</p>
        <Tombol href={CTA.penawaran.href} varian="sekunder" className="mt-8 self-start">
          {CTA.penawaran.label}
        </Tombol>
      </article>
    </div>
  );
}

function Daftar({ isi }: { isi: readonly string[] }) {
  return (
    <ul className="mt-6 grid gap-2.5">
      {isi.map((b) => (
        <li key={b} className="flex gap-3">
          <CheckIcon size={20} weight="bold" aria-hidden="true" className="mt-1 shrink-0 text-nila" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}
