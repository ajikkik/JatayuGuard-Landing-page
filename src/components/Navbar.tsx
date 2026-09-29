import Link from "next/link";
import { ListIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { CTA, NAV, URL_DASHBOARD } from "@/lib/site";
import { Logo } from "./Logo";
import { Tombol } from "./Tombol";

const TAUTAN =
  "flex min-h-11 items-center text-[0.9375rem] font-medium text-tinta-redup transition-colors duration-150 hover:text-tinta";

export function Navbar() {
  const menu = URL_DASHBOARD ? [...NAV, { href: URL_DASHBOARD, label: "Dashboard" }] : NAV;

  return (
    /* `relative` menjadi jangkar panel menu mobil. */
    <header className="kaca sticky top-0 z-40 border-b border-garis">
      <nav
        aria-label="Navigasi utama"
        className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Logo />

        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-7 md:flex">
            {menu.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={TAUTAN}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Pembungkus yang disembunyikan, bukan tombolnya: display tombol
              (inline-flex) akan menimpa `hidden` bila ditaruh di elemen yang sama. */}
          <div className="hidden sm:block">
            <Tombol href={CTA.preorder.href} className="min-h-11!">
              {CTA.preorder.label}
            </Tombol>
          </div>

          {/* Menu mobil memakai <details>: tanpa JS pun tetap bisa dibuka. */}
          <details id="menu-mobil" className="group md:hidden">
            <summary
              aria-label="Menu navigasi"
              className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-tombol text-tinta"
            >
              <ListIcon size={24} aria-hidden="true" className="group-open:hidden" />
              <XIcon size={24} aria-hidden="true" className="hidden group-open:block" />
            </summary>

            <div className="absolute inset-x-0 top-full border-b border-garis bg-kain">
              <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
                {menu.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={TAUTAN}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="mt-3 pb-2">
                  <Tombol href={CTA.preorder.href} className="w-full">
                    {CTA.preorder.label}
                  </Tombol>
                </li>
              </ul>
            </div>
          </details>
        </div>
      </nav>

      {/* Menutup menu setelah tautan diklik. Delegasi di document, tidak
          bergantung pada hidrasi React. Tanpa skrip ini menu tetap berfungsi. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{document.addEventListener("click",function(e){var m=document.getElementById("menu-mobil");if(m&&m.open&&e.target.closest("#menu-mobil a")){m.open=false}})}catch(e){}`,
        }}
      />
    </header>
  );
}
