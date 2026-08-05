import Image from "next/image";
import { BellRinging, Fan, Wrench, CpuIcon } from "@phosphor-icons/react/dist/ssr";
import { SOLUSI } from "@/lib/content";
import { bacaAset } from "@/lib/aset";
import { BatikRiskIndex } from "@/components/demo/BatikRiskIndex";
import { Ungkap } from "@/components/Ungkap";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * NYELUP — Solusi & signature element.
 * Indigo dominan di sini (warna "meresap" / proses celup).
 *
 * Slot demo Batik Risk Index diisi pada Fase 2. Placeholder di bawah menjaga
 * tinggi layout supaya hierarki informasi bisa divalidasi lebih dulu tanpa
 * animasi (roadmap Fase 1).
 */

const ikonFitur = [BellRinging, Fan, Wrench];

export function Nyelup() {
  /* Server component — aset dibaca saat render, jadi begitu file ditaruh di
     public/aset ia langsung terpakai tanpa ubah kode. */
  const aset = bacaAset();

  return (
    <section
      id="nyelup"
      aria-labelledby="nyelup-judul"
      className="tekstur-nyelup"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <Ungkap className="max-w-2xl">
          <Eyebrow>{SOLUSI.eyebrow}</Eyebrow>
          <h2
            id="nyelup-judul"
            className="font-display mt-7 text-3xl font-semibold text-balance text-mori sm:text-4xl lg:text-5xl"
          >
            {/* Polos — lihat catatan rumus aksen di Nyanting. */}
            {SOLUSI.judul} {SOLUSI.judulAksen}
          </h2>
          <p className="mt-6 text-pretty text-mori-redup">{SOLUSI.deskripsi}</p>
        </Ungkap>

        {/* ---- Signature demo ---- */}
        {/* kaca-pekat (malam/85), bukan kaca-gelap: teks status demo memakai
            soga-terang & lumut-terang yang hanya aman di permukaan mendekati
            Malam. Di malam/80 soga-terang baru 4.48:1 — belum lolos AA.
            Kepadatannya sekaligus menjadikan demo permukaan paling menonjol. */}
        {/* Pembungkus terpisah, BUKAN atribut di <Ungkap>: Ungkap tidak
            meneruskan props sembarang, jadi penandanya akan hilang diam-diam.
            Pin dikenakan ke elemen ini; animasi ungkap tetap milik anak di
            dalamnya, sehingga transform keduanya tidak berebut. */}
        <div data-pin-demo className="mt-16">
          <Ungkap className="kaca-pekat rounded-kartu p-6 sm:p-10">
            <div className="mb-9 max-w-md">
              <h3 className="font-display text-2xl text-mori">
                {SOLUSI.demo.judul}
              </h3>
              <p className="mt-3 text-sm text-mori-redup">
                {SOLUSI.demo.keterangan}
              </p>
            </div>
            <BatikRiskIndex gambarKain={aset.batik} />
          </Ungkap>
        </div>

        {/* ---- Fitur ---- */}
        <Ungkap sebagai="ul" berurut className="mt-16 grid gap-5 md:grid-cols-3">
          {SOLUSI.fitur.map((fitur, i) => {
            const Ikon = ikonFitur[i];
            return (
              <li
                key={fitur.nama}
                className="kaca-gelap rounded-kartu p-6"
              >
                <Ikon
                  size={26}
                  weight="regular"
                  aria-hidden="true"
                  className="text-prada"
                />
                <h3 className="mt-5 font-medium text-mori">{fitur.nama}</h3>
                <p className="mt-2.5 text-sm text-mori-redup">
                  {fitur.deskripsi}
                </p>
              </li>
            );
          })}
        </Ungkap>

        {/* ---- Isi perangkat ----
             Panel ini mengklaim casing gunungan 3D print, jadi ia WAJIB
             menunjukkan bendanya. Sebelum ada foto, klaim soal wujud fisik
             hanya ditemani ikon chip — itu celah kredibilitas terbesar di
             halaman ini untuk audiens yang diminta membayar Rp380.000.
             Tanpa foto, layoutnya otomatis kembali satu kolom. */}
        <Ungkap className="kaca-gelap mt-16 rounded-kartu p-6 sm:p-8">
          <div
            className={
              aset.purwarupa
                ? "grid gap-8 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center"
                : ""
            }
          >
            {aset.purwarupa && (
              <Image
                src={aset.purwarupa}
                alt="Purwarupa JatayuGuard: casing 3D print berbentuk gunungan dengan layar dan sensor cahaya, diletakkan di atas kain batik parang."
                width={1100}
                height={1100}
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 90vw, 100vw"
                className="w-full rounded-kartu object-cover"
              />
            )}

            <div>
              <div className="flex items-start gap-4">
                <CpuIcon
                  size={26}
                  weight="regular"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-prada"
                />
                <div>
                  <h3 className="font-medium text-mori">
                    {SOLUSI.perangkat.judul}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm text-mori-redup">
                    {SOLUSI.perangkat.keterangan}
                  </p>
                </div>
              </div>

              <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-mori/15 pt-7 sm:grid-cols-3">
                {SOLUSI.perangkat.komponen.map((k) => (
                  <div key={k.nama}>
                    <dt className="font-mono text-sm text-mori">{k.nama}</dt>
                    <dd className="mt-1 text-xs text-mori-redup">{k.peran}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Ungkap>
      </div>
    </section>
  );
}
