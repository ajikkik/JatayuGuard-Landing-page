import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MesinScroll } from "@/components/MesinScroll";
import { Nglorod } from "@/components/sections/Nglorod";
import { Nyanting } from "@/components/sections/Nyanting";
import { Nyelup } from "@/components/sections/Nyelup";
import { Ngeringkan } from "@/components/sections/Ngeringkan";
import { Dadi } from "@/components/sections/Dadi";

/**
 * Urutan narasi mengikuti tahapan membatik:
 * Nglorod → Nyanting → Nyelup → Ngeringkan → Dadi.
 */
export default function Home() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-kartu focus:bg-prada focus:px-4 focus:py-2.5 focus:font-medium focus:text-malam"
      >
        Lompat ke konten utama
      </a>

      <MesinScroll />
      <Navbar />

      <main id="konten" className="flex-1">
        {/* Tanpa divider antar-section. Peralihan warna sekarang dikerjakan
            oleh ramp gradasi di dalam padding atas tiap section (lihat
            globals.css) — pita diagonal di atasnya jadi lapisan kedua yang
            justru menabrak gradasi itu. */}
        <Nglorod />
        <Nyanting />
        <Nyelup />
        <Ngeringkan />
        <Dadi />
      </main>

      <Footer />
    </>
  );
}
