import type { Metadata } from "next";
import Image from "next/image";
import { CheckIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { StatusPil } from "@/components/StatusPil";
import { Tombol } from "@/components/Tombol";
import fotoDashboard from "@/gambar/dashboard.webp";
import fotoPerakitan from "@/gambar/perakitan.webp";
import fotoTelegram from "@/gambar/telegram.webp";
import { META, PRODUK } from "@/lib/konten";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: META.produk.title,
  description: META.produk.description,
  alternates: { canonical: "/produk" },
};

export default function Produk() {
  const { isi, bri, jarakJauh, kalibrasi, banding, batas, pembuat } = PRODUK;

  return (
    <>
      <header className="wadah pt-12 pb-14 md:pt-16">
        <h1 className="judul-1 max-w-[20ch]">{PRODUK.judul}</h1>
        <p className="mt-5 max-w-[60ch] text-lg text-tinta-redup">{PRODUK.pengantar}</p>
      </header>

      {/* Isi perangkat: 3 kluster + foto perakitan */}
      <section className="wadah grid gap-12 pb-20 md:pb-28 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="judul-2">{isi.judul}</h2>
          <div className="mt-8 grid gap-8">
            {isi.kluster.map((k) => (
              <div key={k.nama} className="border-t border-garis pt-6">
                <h3 className="font-semibold text-nila">{k.nama}</h3>
                <dl className="mt-3 grid gap-3">
                  {k.butir.map(([nama, nilai]) => (
                    <div key={nama} className="grid gap-1 sm:grid-cols-[12rem_1fr]">
                      <dt className="font-medium">{nama}</dt>
                      <dd className="text-tinta-redup">{nilai}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
        <figure className="lg:col-span-5">
          <Image
            src={fotoPerakitan}
            alt={isi.altPerakitan}
            placeholder="blur"
            sizes="(min-width: 1024px) 440px, 100vw"
            className="aspect-[4/3] w-full rounded-kartu object-cover"
          />
          <figcaption className="mt-3 text-sm text-tinta-redup">{isi.keteranganPerakitan}</figcaption>
        </figure>
      </section>

      {/* Rumus BRI */}
      <section id="bri" className="bg-kain-2 py-20 md:py-28">
        <div className="wadah">
          <h2 className="judul-2">{bri.judul}</h2>
          <p className="mt-5 max-w-[65ch] text-tinta-redup">{bri.isi}</p>

          <div className="mt-10 overflow-x-auto rounded-kartu border border-garis bg-permukaan">
            <table className="w-full min-w-[36rem] text-left">
              <thead className="text-sm text-tinta-redup">
                <tr>
                  <th scope="col" className="p-5 font-medium">Faktor</th>
                  <th scope="col" className="p-5 font-medium">Skor maksimum</th>
                  <th scope="col" className="p-5 font-medium">Aturan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-garis border-t border-garis">
                {bri.tabel.map((b) => (
                  <tr key={b.faktor} className="align-top">
                    <th scope="row" className="p-5 font-semibold">{b.faktor}</th>
                    <td className="p-5 font-mono text-lg tabular-nums">{b.bobot}</td>
                    <td className="p-5">
                      <ul className="grid gap-1 text-tinta-redup">
                        {b.aturan.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 max-w-[65ch]">{bri.ambang}</p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {bri.zona.map((z) => (
              <li key={z.status} className="border-t border-garis pt-4">
                <StatusPil status={z.status} />
                <p className="mt-3 font-mono text-lg tabular-nums">{z.rentang}</p>
                <p className="text-tinta-redup">{z.buzzer}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[65ch] text-tinta-redup">{bri.alasanUv}</p>
        </div>
      </section>

      {/* Dashboard & Telegram: tangkapan layar asli */}
      <section className="wadah py-20 md:py-28">
        <h2 className="judul-2">{jarakJauh.judul}</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <figure>
            <Image
              src={fotoDashboard}
              alt={jarakJauh.altDashboard}
              sizes="550px"
              className="w-full max-w-[550px] rounded-kartu border border-garis"
            />
            <figcaption className="mt-4 max-w-[55ch] text-tinta-redup">{jarakJauh.dashboard}</figcaption>
          </figure>
          <figure>
            <Image
              src={fotoTelegram}
              alt={jarakJauh.altTelegram}
              sizes="380px"
              className="w-full max-w-[380px] rounded-kartu"
            />
            <figcaption className="mt-4 max-w-[45ch] text-tinta-redup">{jarakJauh.telegram}</figcaption>
          </figure>
        </div>
      </section>

      {/* Kalibrasi */}
      <section id="kalibrasi" className="bg-kain-2 py-20 md:py-28">
        <div className="wadah">
          <h2 className="judul-2">{kalibrasi.judul}</h2>
          <p className="mt-5 max-w-[65ch] text-tinta-redup">{kalibrasi.isi}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <TabelKoreksi judul="Suhu" baris={kalibrasi.suhu} catatan={kalibrasi.ketidakpastianSuhu} />
            <TabelKoreksi judul="Kelembapan" baris={kalibrasi.rh} catatan={kalibrasi.ketidakpastianRh} />
          </div>
          <p className="mt-6 text-sm text-tinta-redup">{kalibrasi.catatan}</p>
          <p className="mt-2 font-mono text-sm">{kalibrasi.sertifikat}</p>
        </div>
      </section>

      {/* Perbandingan */}
      <section className="wadah py-20 md:py-28">
        <h2 className="judul-2">{banding.judul}</h2>
        <div className="mt-10 overflow-x-auto rounded-kartu border border-garis bg-permukaan">
          <table className="w-full min-w-[44rem] text-left">
            <thead>
              <tr className="text-sm">
                <td className="p-5" />
                {banding.kolom.map((k, i) => (
                  <th
                    key={k}
                    scope="col"
                    className={`p-5 font-semibold ${i === banding.kolom.length - 1 ? "text-nila" : "text-tinta-redup"}`}
                  >
                    {k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-garis border-t border-garis">
              {banding.baris.map((b) => (
                <tr key={b.fitur}>
                  <th scope="row" className="p-5 font-medium">{b.fitur}</th>
                  {b.nilai.map((n, i) => (
                    <td key={i} className="p-5">
                      <SelBanding nilai={n} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Batas & pembuat */}
      <section className="bg-kain-2 py-20 md:py-28">
        <div className="wadah grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="judul-2">{batas.judul}</h2>
            <ul className="mt-8 grid gap-4">
              {batas.daftar.map((b) => (
                <li key={b} className="border-t border-garis pt-4">{b}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-xl font-bold">{pembuat.judul}</h2>
            <p className="mt-3 text-tinta-redup">{pembuat.isi}</p>
            <Tombol href={CTA.preorder.href} className="mt-8">
              {CTA.preorder.label}
            </Tombol>
          </div>
        </div>
      </section>
    </>
  );
}

function TabelKoreksi({
  judul,
  baris,
  catatan,
}: {
  judul: string;
  baris: readonly (readonly [string, string])[];
  catatan: string;
}) {
  return (
    <div className="rounded-kartu border border-garis bg-permukaan p-6">
      <table className="w-full text-left">
        <caption className="text-left font-semibold">{judul}</caption>
        <thead className="text-sm text-tinta-redup">
          <tr>
            <th scope="col" className="pt-4 pb-2 font-medium">Penunjukan alat</th>
            <th scope="col" className="pt-4 pb-2 font-medium">Koreksi</th>
          </tr>
        </thead>
        <tbody className="font-mono tabular-nums">
          {baris.map(([tunjuk, koreksi]) => (
            <tr key={tunjuk}>
              <td className="py-1.5">{tunjuk}</td>
              <td className="py-1.5">{koreksi}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-tinta-redup">{catatan}</p>
    </div>
  );
}

function SelBanding({ nilai }: { nilai: string }) {
  if (nilai === "ya")
    return (
      <span className="inline-flex items-center gap-1.5 text-aman">
        <CheckIcon size={20} weight="bold" aria-hidden="true" />
        Ya
      </span>
    );
  if (nilai === "tidak")
    return (
      <span className="inline-flex items-center gap-1.5 text-tinta-redup">
        <XIcon size={18} aria-hidden="true" />
        Tidak
      </span>
    );
  return <span>{nilai}</span>;
}
