import Image from "next/image";
import {
  BellRingingIcon,
  BuildingsIcon,
  CalculatorIcon,
  CellSignalFullIcon,
  DeviceMobileIcon,
  DropIcon,
  FileTextIcon,
  MapPinIcon,
  MonitorIcon,
  PlugIcon,
  SealCheckIcon,
  SunIcon,
  ThermometerIcon,
  WifiHighIcon,
} from "@phosphor-icons/react/dist/ssr";
import { DemoRisiko } from "@/components/DemoRisiko";
import { KartuHarga } from "@/components/KartuHarga";
import { RakLemari } from "@/components/RakLemari";
import { TanyaJawab } from "@/components/TanyaJawab";
import { Tombol } from "@/components/Tombol";
import fotoLemari from "@/gambar/lemari-barat.webp";
import fotoUnit from "@/gambar/unit-meja.webp";
import {
  BUKTI_RINGKAS,
  CARA_KERJA,
  HARGA_TEKS,
  HERO,
  LAPANGAN,
  MASALAH,
  META,
  PEMBELI,
  PENUTUP,
  PERANGKAT,
  TANYA,
} from "@/lib/konten";
import { ALAMAT_SITUS, CTA, EMAIL, HARGA, WHATSAPP_TAMPIL, rupiah } from "@/lib/site";

/**
 * Beranda: cerita jualan dari masalah sampai harga (docs/rombak/DESIGN.md §7).
 * Blok yang hanya dipakai di sini sengaja tinggal di file ini, urut tampil.
 */
export default function Beranda() {
  return (
    <>
      <JsonLd />
      <Hero />
      <BuktiRingkas />
      <Masalah />
      <CaraKerja />
      <BuktiLapangan />
      <Perangkat />
      <PembeliPertama />
      <Harga />
      <Tanya />
      <Penutup />
    </>
  );
}

function Hero() {
  return (
    <section className="wadah grid items-center gap-10 pt-10 pb-14 md:pt-14 lg:grid-cols-[1.45fr_1fr] lg:gap-14 lg:pb-20">
      <div>
        <h1 className="judul-1">{HERO.judul}</h1>
        <p className="mt-6 max-w-[34rem] text-lg text-tinta-redup lg:text-xl">{HERO.sub}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Tombol href={CTA.preorder.href}>{CTA.preorder.label}</Tombol>
          <Tombol href={CTA.penawaran.href} varian="sekunder">
            {CTA.penawaran.label}
          </Tombol>
        </div>
      </div>
      <figure>
        <Image
          src={fotoLemari}
          alt={HERO.altFoto}
          placeholder="blur"
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 420px, 100vw"
          className="aspect-[4/3] w-full rounded-kartu object-cover object-[30%_25%] lg:aspect-[4/5]"
        />
        <figcaption className="mt-3 text-sm text-tinta-redup">{HERO.keteranganFoto}</figcaption>
      </figure>
    </section>
  );
}

const IKON_BUKTI = {
  museum: BuildingsIcon,
  kalibrasi: SealCheckIcon,
  hki: FileTextIcon,
  lokasi: MapPinIcon,
} as const;

function BuktiRingkas() {
  return (
    <section aria-label="Bukti singkat" className="border-y border-garis">
      <ul className="wadah grid grid-cols-2 gap-x-6 gap-y-5 py-7 md:grid-cols-4">
        {BUKTI_RINGKAS.map((b) => {
          const Ikon = IKON_BUKTI[b.ikon];
          return (
            <li key={b.teks} className="flex items-start gap-3 text-sm font-medium">
              <Ikon size={24} aria-hidden="true" className="shrink-0 text-nila" />
              {b.teks}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const IKON_PENYEBAB = [DropIcon, ThermometerIcon, SunIcon];

function Masalah() {
  return (
    <section className="bg-kain-2 py-20 md:py-28">
      <div className="wadah grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div data-muncul className="lg:col-span-5">
          <p className="angka-besar text-nila">{MASALAH.angka}</p>
          <p className="mt-5 text-lg">{MASALAH.kalimatAngka}</p>
          <p className="mt-3 text-lg font-semibold">{MASALAH.kalimatKedua}</p>
          <p className="mt-4 text-sm text-tinta-redup">{MASALAH.sumber}</p>
        </div>
        <div className="lg:col-span-7">
          <h2 className="judul-2">{MASALAH.judul}</h2>
          <ul className="mt-8">
            {MASALAH.penyebab.map((p, i) => {
              const Ikon = IKON_PENYEBAB[i];
              return (
                <li key={p.nama} className="flex gap-4 border-t border-garis py-6">
                  <Ikon size={28} aria-hidden="true" className="mt-0.5 shrink-0 text-soga" />
                  <div>
                    <h3 className="text-lg font-semibold">{p.nama}</h3>
                    <p className="mt-1 text-tinta-redup">{p.teks}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="border-t border-garis pt-6 text-lg font-semibold">{MASALAH.penutup}</p>
        </div>
      </div>
    </section>
  );
}

const IKON_LANGKAH = {
  pasang: PlugIcon,
  baca: CellSignalFullIcon,
  nilai: CalculatorIcon,
  kabari: BellRingingIcon,
} as const;

function CaraKerja() {
  return (
    <section id="cara-kerja" className="py-20 md:py-28">
      <div className="wadah">
        <p className="text-sm font-semibold text-nila">{CARA_KERJA.label}</p>
        <h2 className="judul-2 mt-3 max-w-[24ch]">{CARA_KERJA.judul}</h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {CARA_KERJA.langkah.map((l) => {
            const Ikon = IKON_LANGKAH[l.ikon];
            return (
              <li key={l.nama} data-muncul>
                <Ikon size={28} aria-hidden="true" className="text-nila" />
                <h3 className="mt-4 text-lg font-semibold">{l.nama}</h3>
                <p className="mt-1.5 text-tinta-redup">{l.teks}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-16">
          <DemoRisiko />
        </div>
      </div>
    </section>
  );
}

function BuktiLapangan() {
  const k = LAPANGAN.kalibrasi;
  return (
    <section className="bg-kain-2 py-20 md:py-28">
      <div className="wadah">
        <p className="text-sm font-semibold text-nila">{LAPANGAN.label}</p>
        <h2 className="judul-2 mt-3 max-w-[22ch]">{LAPANGAN.judul}</h2>
        <p className="mt-5 max-w-[65ch] text-tinta-redup">{LAPANGAN.isi}</p>
        <div data-muncul className="mt-10">
          <RakLemari />
        </div>

        <div className="mt-16 grid gap-8 border-t border-garis pt-12 lg:grid-cols-12">
          <p className="lg:col-span-4">
            <span className="block text-6xl font-extrabold tracking-[-0.04em] tabular-nums text-nila md:text-7xl">
              {k.angka}
            </span>
            <span className="mt-2 block text-tinta-redup">{k.angkaKeterangan}</span>
          </p>
          <div className="lg:col-span-8">
            <h3 className="text-2xl font-bold">{k.judul}</h3>
            <p className="mt-3 max-w-[65ch] text-tinta-redup">{k.isi}</p>
            <p className="mt-4 font-mono text-sm">{k.sertifikat}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const IKON_SPEK = {
  rh: DropIcon,
  uv: SunIcon,
  wifi: WifiHighIcon,
  layar: DeviceMobileIcon,
  daya: PlugIcon,
  jauh: MonitorIcon,
} as const;

function Perangkat() {
  return (
    <section className="py-20 md:py-28">
      <div className="wadah">
        <h2 className="judul-2 max-w-[20ch]">{PERANGKAT.judul}</h2>
        <p className="mt-5 max-w-[65ch] text-tinta-redup">{PERANGKAT.isi}</p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3">
          <Image
            src={fotoUnit}
            alt={PERANGKAT.altFoto}
            placeholder="blur"
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/3] h-full w-full rounded-kartu object-cover sm:col-span-2 lg:row-span-3 lg:aspect-auto"
          />
          {PERANGKAT.spek.map((s, i) => {
            const Ikon = IKON_SPEK[s.ikon];
            /* Sel 2 dan 5 diberi latar soga: warna bahan casing, penanda ritme. */
            const soga = i === 1 || i === 4;
            return (
              <div
                key={s.nama}
                data-muncul
                className={`flex flex-col justify-between gap-6 rounded-kartu border border-garis p-5 ${soga ? "latar-soga" : "bg-permukaan"}`}
              >
                <Ikon size={26} aria-hidden="true" className="text-soga" />
                <div>
                  <h3 className="font-semibold">{s.nama}</h3>
                  <p className="mt-1 text-sm text-tinta-redup">{s.teks}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PembeliPertama() {
  return (
    <section className="bg-kain-2 py-20 md:py-28">
      <div className="wadah">
        <h2 className="judul-2">{PEMBELI.judul}</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <blockquote className="text-4xl font-bold leading-[1.1] tracking-[-0.02em] md:text-6xl">
              <p>“{PEMBELI.kutipan}”</p>
            </blockquote>
            <figcaption className="mt-5 font-semibold">{PEMBELI.kutipanOleh}</figcaption>
            <p className="mt-2 max-w-[50ch] text-tinta-redup">{PEMBELI.kutipanLanjut}</p>
          </figure>
          <ul className="grid content-start gap-6 lg:col-span-5">
            {PEMBELI.lainnya.map((p) => (
              <li key={p.oleh} className="border-t border-garis pt-5">
                <p className="font-semibold">{p.oleh}</p>
                <p className="mt-1 text-tinta-redup">{p.teks}</p>
              </li>
            ))}
          </ul>
        </div>
        <dl className="mt-14 grid gap-8 border-t border-garis pt-10 sm:grid-cols-2">
          {PEMBELI.survei.map((s) => (
            <div key={s.teks}>
              <dt className="sr-only">{s.teks}</dt>
              <dd>
                <span className="text-5xl font-extrabold tracking-[-0.03em] tabular-nums">{s.angka}</span>
                {s.satuan && <span className="ml-2 text-tinta-redup">{s.satuan}</span>}
                <span aria-hidden="true" className="mt-2 block text-tinta-redup">
                  {s.teks}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Harga() {
  return (
    <section id="harga" className="py-20 md:py-28">
      <div className="wadah">
        <h2 className="judul-2">{HARGA_TEKS.judul}</h2>
        <p className="mt-5 max-w-[65ch] text-tinta-redup">{HARGA_TEKS.jangkar}</p>
        <div className="mt-10">
          <KartuHarga />
        </div>
        <ul className="mt-8 grid gap-2 text-tinta-redup sm:grid-cols-2">
          <li>
            {HARGA_TEKS.catatanDp} <strong className="font-semibold text-tinta">{rupiah(HARGA.dp)}</strong> per unit.
          </li>
          <li>{HARGA_TEKS.catatanUjiCoba}</li>
        </ul>
      </div>
    </section>
  );
}

function Tanya() {
  return (
    <section className="bg-kain-2 py-20 md:py-28">
      <div className="wadah grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="judul-2">{TANYA.judul}</h2>
          <p className="mt-5 text-tinta-redup">{TANYA.ajakan}</p>
          <Tombol href={CTA.whatsapp.href} varian="sekunder" className="mt-5">
            {CTA.whatsapp.label}
          </Tombol>
        </div>
        <div className="lg:col-span-8">
          <TanyaJawab daftar={TANYA.daftar} />
        </div>
      </div>
    </section>
  );
}

function Penutup() {
  return (
    <section className="bg-nila py-20 text-di-atas-nila md:py-24">
      <div className="wadah flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <h2 className="judul-2">{PENUTUP.judul}</h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Tombol href={CTA.preorder.href} varian="terbalik">
            {CTA.preorder.label}
          </Tombol>
          <a
            href={CTA.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            atau {CTA.whatsapp.label}
          </a>
        </div>
      </div>
    </section>
  );
}

/* JSON-LD Product + Organization. `<` di-escape sesuai panduan Next (json-ld.md). */
function JsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "JatayuGuard",
      description: META.beranda.description,
      image: `${ALAMAT_SITUS}${fotoUnit.src}`,
      brand: { "@type": "Brand", name: "JatayuGuard" },
      offers: {
        "@type": "Offer",
        price: HARGA.satuan,
        priceCurrency: "IDR",
        availability: "https://schema.org/PreOrder",
        url: `${ALAMAT_SITUS}/pre-order`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "JatayuGuard",
      url: ALAMAT_SITUS,
      email: EMAIL,
      telephone: WHATSAPP_TAMPIL,
      address: { "@type": "PostalAddress", addressLocality: "Yogyakarta", addressCountry: "ID" },
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
