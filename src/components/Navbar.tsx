import Link from "next/link";
import Image from "next/image";
import { CTA, NAV } from "@/lib/site";
import { bacaAset } from "@/lib/aset";
import { CtaPrimer } from "@/components/ui/Cta";

/**
 * Navbar sticky dengan CTA institusional ringkas.
 *
 * Brief §6.2: pengunjung institusional yang sudah convinced sebelum sampai
 * section akhir jangan dipaksa scroll penuh dulu — CTA sekunder harus
 * terjangkau sejak awal.
 */
export function Navbar() {
  const aset = bacaAset();

  return (
    /* kaca-navbar dikunci di malam/80: navbar melayang di atas gunungan emas
       saat hero, dan di bawah itu teks sekunder gagal kontras AA. */
    <header className="kaca-navbar sticky top-0 z-40">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        {/* Logo + wordmark. Lambang Jatayu itu lebar (bentang sayap), jadi ia
            tidak bisa berdiri sendiri di navbar setinggi 64px — pada ukuran
            segitu sayapnya jadi bubur. Dipasangkan dengan wordmark, lambang
            cukup jadi penanda dan wordmark yang mengerjakan keterbacaan.
            Kalau file logo belum ada, wordmark tetap tampil sendiri. */}
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="JatayuGuard — kembali ke atas"
        >
          {aset.logo && (
            <Image
              src={aset.logo}
              alt=""
              width={900}
              height={512}
              priority
              className="h-8 w-auto sm:h-9"
            />
          )}
          <span className="font-display text-lg font-semibold text-mori">
            Jatayu<span className="text-prada">Guard</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-sm text-mori-redup transition-colors duration-200 hover:text-mori"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <CtaPrimer href={CTA.institusi.href} target="_blank" rel="noopener noreferrer">
          {CTA.institusi.label}
        </CtaPrimer>
      </nav>
    </header>
  );
}
