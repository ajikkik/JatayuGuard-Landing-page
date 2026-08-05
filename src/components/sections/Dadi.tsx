import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { PENUTUP } from "@/lib/content";
import { CTA } from "@/lib/site";
import { CtaPrimer, CtaSekunderTerang } from "@/components/ui/Cta";
import { FormulirInstitusi } from "@/components/FormulirInstitusi";
import { Ungkap } from "@/components/Ungkap";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * DADI — CTA penutup. Kain selesai, Prada boleh jadi warna utama tombol.
 *
 * Dua CTA berdampingan (brief §6):
 *  - "Beli Sekarang"  → WhatsApp pre-filled, segmen B2C
 *  - "Request Demo"   → WhatsApp pre-filled formal + formulir untuk institusi
 *
 * Fase 1 memasang struktur & layout formulir. Submit handler + API route
 * dikerjakan di Fase 7.
 */
export function Dadi() {
  return (
    <section
      id="dadi"
      aria-labelledby="dadi-judul"
      className="tekstur-dadi bg-mori-soga text-malam"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
        <Ungkap className="max-w-2xl">
          <Eyebrow terang>{PENUTUP.eyebrow}</Eyebrow>
          <h2
            id="dadi-judul"
            className="font-display mt-7 text-3xl font-semibold text-balance text-malam sm:text-4xl lg:text-5xl"
          >
            {/* Polos — lihat catatan rumus aksen di Nyanting. */}
            {PENUTUP.judul} {PENUTUP.judulAksen}
          </h2>
          <p className="mt-6 text-pretty text-malam-redup">
            {PENUTUP.deskripsi}
          </p>
        </Ungkap>

        {/* ---- Paket harga ---- */}
        <Ungkap berurut className="mt-16 grid gap-5 md:grid-cols-2">
          {PENUTUP.harga.map((paket, i) => {
            const primer = i === 0;
            return (
              <div
                key={paket.nama}
                /* Paket primer tetap Malam pekat, bukan kaca: ini satu-satunya
                   CTA utama di section dan harus paling berat secara visual.
                   Kaca di sini justru melemahkannya. */
                className={`flex flex-col rounded-kartu p-7 sm:p-8 ${
                  primer
                    ? "border border-prada bg-malam text-mori shadow-[0_18px_50px_-18px_color-mix(in_srgb,var(--color-malam)_55%,transparent)]"
                    : "kaca-terang"
                }`}
              >
                {/* Sans: data di kartu ini adalah harganya, dan harga itu yang
                    memakai mono. Nama paket ikut mono membuat keduanya setara
                    padahal tidak. */}
                <h3
                  className={`text-sm font-medium ${
                    primer ? "text-mori-redup" : "text-malam-redup"
                  }`}
                >
                  {paket.nama}
                </h3>
                <p
                  className={`mt-2 text-sm ${primer ? "text-mori-redup" : "text-malam-redup"}`}
                >
                  {paket.untuk}
                </p>

                {/* Prada asli HANYA aman di kartu primer yang berlatar Malam
                    (7.46:1). Di kartu institusi yang berlatar terang ia cuma
                    1.78:1 — dan itu justru harga paling komersial di halaman
                    ini. Varian -gelap dipakai di sana. */}
                <p
                  className={`mt-7 font-mono text-4xl tabular-nums ${
                    primer ? "text-prada" : "text-prada-gelap"
                  }`}
                >
                  {paket.angka}
                </p>
                <p
                  className={`mt-1 text-xs ${primer ? "text-mori-redup" : "text-malam-redup"}`}
                >
                  {paket.satuan}
                </p>

                <ul className="mt-7 flex-1 space-y-3">
                  {paket.rincian.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-sm">
                      {/* Ikon menyampaikan makna (butir termasuk / tidak),
                          jadi ia terikat minimum 3:1 untuk elemen non-teks —
                          sama seperti harga di atas. */}
                      <CheckIcon
                        size={16}
                        weight="bold"
                        aria-hidden="true"
                        className={`mt-1 shrink-0 ${
                          primer ? "text-prada" : "text-prada-gelap"
                        }`}
                      />
                      <span
                        className={primer ? "text-mori" : "text-malam-redup"}
                      >
                        {r}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  {primer ? (
                    <CtaPrimer
                      href={CTA.beli.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      ukuran="besar"
                      className="w-full"
                    >
                      {CTA.beli.label}
                    </CtaPrimer>
                  ) : (
                    <CtaSekunderTerang
                      href={CTA.institusi.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      ukuran="besar"
                      className="w-full"
                    >
                      {CTA.institusi.label}
                    </CtaSekunderTerang>
                  )}
                </div>
              </div>
            );
          })}
        </Ungkap>

        {/* ---- Formulir institusional ---- */}
        <Ungkap className="mt-20 border-t border-garis-terang pt-14">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* Kolom kiri dulu hanya berisi judul + satu paragraf, menyisakan
                rongga besar tepat di titik keputusan. Diisi hal yang justru
                mengurangi keraguan di detik terakhir: kapan dibalas, siapa yang
                membalas, dan jalur cepat kalau tidak mau menunggu. */}
            <div>
              <h3 className="font-display text-2xl text-malam">
                {PENUTUP.formulir.judul}
              </h3>
              <p className="mt-3 max-w-sm text-sm text-malam-redup">
                {PENUTUP.formulir.keterangan}
              </p>

              <dl className="mt-9 space-y-5 border-t border-garis-terang pt-7">
                <div>
                  <dt className="text-sm font-medium text-malam">
                    Waktu balasan
                  </dt>
                  <dd className="mt-1.5 text-sm text-malam">
                    Maksimal 1×24 jam kerja, langsung dari tim JatayuGuard.
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-malam">
                    Yang bisa diminta
                  </dt>
                  <dd className="mt-1.5 text-sm text-malam">
                    Penawaran resmi, demo perangkat, atau uji coba di ruang
                    penyimpanan Anda sendiri.
                  </dd>
                </div>
              </dl>

              <p className="mt-8 text-sm text-malam-redup">
                Butuh lebih cepat?{" "}
                <a
                  href={CTA.institusi.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-malam underline underline-offset-4"
                >
                  Hubungi lewat WhatsApp
                </a>
              </p>
            </div>

            <FormulirInstitusi />
          </div>
        </Ungkap>
      </div>
    </section>
  );
}
