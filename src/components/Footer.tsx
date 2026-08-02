import Image from "next/image";
import { HERO } from "@/lib/content";
import { bacaAset } from "@/lib/aset";

export function Footer() {
  const aset = bacaAset();

  return (
    <footer className="border-t border-garis-gelap bg-malam">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          {/* Di footer logo boleh lebih besar: tidak ada tetangga yang
              bersaing, dan di sinilah bentang sayap Jatayu akhirnya terbaca. */}
          {aset.logo && (
            <Image
              src={aset.logo}
              alt=""
              width={900}
              height={512}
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
        <p className="text-xs text-mori-redup">
          Produk lokal Yogyakarta · © {new Date().getFullYear()} JatayuGuard
        </p>
      </div>
    </footer>
  );
}
