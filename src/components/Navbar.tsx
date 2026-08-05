import Link from "next/link";
import Image from "next/image";
import { ListIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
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
       saat hero, dan di bawah itu teks sekunder gagal kontras AA.
       `relative` menjadi jangkar panel menu mobil di bawahnya. */
    <header className="kaca-navbar sticky top-0 z-40 relative">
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
          /* min-w-0 membuat logo yang boleh menyusut kalau ruang tetap kurang,
             bukan tombol CTA di kanan. */
          className="flex min-w-0 items-center gap-2.5"
          aria-label="JatayuGuard, kembali ke atas"
        >
          {aset.logo && (
            <Image
              src={aset.logo}
              alt=""
              width={360}
              height={205}
              priority
              /* width/height di atas menjaga rasio asli file (360:205), TAPI
                 tanpa `sizes` browser mengira gambar selebar viewport dan
                 mengunduh varian 1920px — ~100 KB untuk logo yang tampil
                 selebar 63px, dan `priority` membuatnya ikut menahan render
                 pertama. `sizes` mengarahkan srcset ke varian kecil. */
              sizes="63px"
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
              {/* min-h-11 (44px) — target sentuh. Versi sebelumnya hanya
                  setinggi barisnya sendiri (18px terukur), jadi satu-satunya
                  elemen interaktif di halaman yang melanggar syarat 44×44px
                  di design system §6. Muat tanpa menggeser apa pun: navbar
                  sudah min-h-16. */}
              <a
                href={`#${item.id}`}
                className="flex min-h-11 items-center text-sm text-mori-redup transition-colors duration-200 hover:text-mori"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <CtaPrimer
            href={CTA.institusi.href}
            target="_blank"
            rel="noopener noreferrer"
            /* Nama aksesibilitas dikunci ke label panjang supaya pembaca layar
               tetap mendengar "Request Demo" meski yang tampak "Demo". */
            aria-label={CTA.institusi.label}
            className="whitespace-nowrap"
          >
            <span className="sm:hidden">{CTA.institusi.labelPendek}</span>
            <span className="hidden sm:inline">{CTA.institusi.label}</span>
          </CtaPrimer>

          {/* Menu mobil. Sengaja <details>, bukan state React: tanpa JS pun
              tautannya tetap bisa dibuka — sejalan dengan janji "konten tetap
              terbaca tanpa JavaScript". Skrip di bawah hanya menambah
              kenyamanan (menutup sendiri setelah tautan diklik), bukan syarat
              menu ini berfungsi. */}
          <details id="menu-mobil" className="group md:hidden">
            <summary
              aria-label="Menu navigasi"
              /* list-none + ::-webkit-details-marker membuang segitiga bawaan
                 di semua mesin render. min-h/min-w 11 = 44px, target sentuh. */
              className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center rounded-kartu text-mori-redup transition-colors duration-200 hover:text-mori [&::-webkit-details-marker]:hidden"
            >
              <ListIcon size={24} aria-hidden="true" className="group-open:hidden" />
              <XIcon size={24} aria-hidden="true" className="hidden group-open:block" />
            </summary>

            {/* Panel dijangkarkan ke <header>, bukan ke <details>, supaya ia
                melebar penuh dan tidak menggantung sempit di pojok kanan. */}
            <div className="kaca-navbar absolute inset-x-0 top-full border-t border-garis-gelap">
              <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-8">
                {NAV.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex min-h-11 items-center text-sm text-mori-redup transition-colors duration-200 hover:text-mori"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </div>
      </nav>

      {/* Tanpa ini menu tetap terbuka setelah tautan diklik dan menutupi
          section tujuan. Delegasi di document, jadi tidak bergantung pada
          hidrasi React sama sekali. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{document.addEventListener("click",function(e){var m=document.getElementById("menu-mobil");if(m&&m.open&&e.target.closest("#menu-mobil a")){m.open=false}})}catch(e){}`,
        }}
      />
    </header>
  );
}
