import Link from "next/link";
import { CTA, EMAIL, NAV, WHATSAPP_TAMPIL } from "@/lib/site";
import { Logo } from "./Logo";

const TAUTAN =
  "flex min-h-11 items-center text-tinta-redup transition-colors duration-150 hover:text-tinta";

export function Footer() {
  return (
    <footer className="border-t border-garis bg-kain-2">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo besar />
            <p className="mt-4 max-w-xs text-sm text-tinta-redup">
              Pemantau suhu, kelembapan, dan ultraviolet untuk lemari batik. Dirakit di Yogyakarta.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Halaman</h2>
            <ul className="mt-2 text-sm">
              {[...NAV, { href: CTA.preorder.href, label: "Pre-order" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={TAUTAN}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold">Kontak</h2>
            <ul className="mt-2 text-sm">
              <li>
                <a href={CTA.whatsapp.href} target="_blank" rel="noopener noreferrer" className={TAUTAN}>
                  WhatsApp {WHATSAPP_TAMPIL}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={`${TAUTAN} break-all`}>
                  {EMAIL}
                </a>
              </li>
              <li className="flex min-h-11 items-center text-tinta-redup">Yogyakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-garis pt-6 text-xs text-tinta-redup">
          © 2026 JatayuGuard. Program tercatat dengan Surat Pencatatan Ciptaan No. 001325340.
        </p>
      </div>
    </footer>
  );
}
