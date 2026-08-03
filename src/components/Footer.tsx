import Image from "next/image";
import { HERO } from "@/lib/content";
import { KONTAK, NAV } from "@/lib/site";
import { bacaAset } from "@/lib/aset";

export function Footer() {
  const aset = bacaAset();

  return (
    <footer className="border-t border-garis-gelap bg-malam">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            {/* Di footer logo boleh lebih besar: tidak ada tetangga yang
                bersaing, dan di sinilah bentang sayap Jatayu akhirnya terbaca. */}
            {aset.logo && (
              <Image
                src={aset.logo}
                alt=""
                width={900}
                height={512}
                /* Lihat catatan sizes di Navbar: tanpa ini varian 1920px yang
                   diunduh untuk gambar setinggi 48px. */
                sizes="84px"
                className="mb-4 h-12 w-auto"
              />
            )}
            <p className="font-display text-lg font-semibold text-mori">
              Jatayu<span className="text-prada">Guard</span>
            </p>
            <p className="mt-2 max-w-xs font-mono text-xs tracking-wide text-mori-redup">
              {HERO.tagline}
            </p>
          </div>

          {/* Jalur kontak. Sebelumnya footer hanya berisi logo dan copyright:
              pengunjung institusional yang belum siap mengisi formulir tidak
              punya satu pun cara menghubungi, dan ketiadaan alamat terbaca
              sebagai vendor yang belum jelas. */}
          <div>
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-mori-redup uppercase">
              Kontak
            </h2>
            <ul className="mt-3 text-sm">
              <li>
                <a
                  href={KONTAK.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center text-mori-redup transition-colors duration-200 hover:text-mori"
                >
                  WhatsApp {KONTAK.whatsapp.label}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${KONTAK.email}`}
                  className="flex min-h-11 items-center break-all text-mori-redup transition-colors duration-200 hover:text-mori"
                >
                  {KONTAK.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center text-mori-redup">
                {KONTAK.lokasi}
              </li>
            </ul>
          </div>

          {/* Di ponsel menu utama tersembunyi di balik tombol; daftar ini jadi
              jalan pulang bagi yang sudah terlanjur sampai bawah. */}
          <div>
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-mori-redup uppercase">
              Halaman
            </h2>
            <ul className="mt-3 text-sm">
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex min-h-11 items-center text-mori-redup transition-colors duration-200 hover:text-mori"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-garis-gelap pt-6 text-xs text-mori-redup">
          Produk lokal Yogyakarta · © {new Date().getFullYear()} JatayuGuard
        </p>
      </div>
    </footer>
  );
}
