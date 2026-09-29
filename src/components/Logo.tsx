import Image from "next/image";
import Link from "next/link";
import logo from "@/gambar/logo.png";

/**
 * Lambang navy-emas + wordmark. Di mode gelap lambang diberi alas terang:
 * navy di atas latar gelap nyaris hilang.
 */
export function Logo({ besar = false }: { besar?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="JatayuGuard, beranda"
      className="flex min-h-11 min-w-0 shrink-0 items-center gap-2.5"
    >
      <span className="rounded-tombol dark:bg-[#f4f3ef] dark:px-1 dark:py-0.5">
        <Image
          src={logo}
          alt=""
          sizes={besar ? "84px" : "56px"}
          className={besar ? "h-12 w-auto" : "h-8 w-auto"}
        />
      </span>
      <span className={`font-bold tracking-[-0.01em] ${besar ? "text-xl" : "text-lg"}`}>
        JatayuGuard
      </span>
    </Link>
  );
}
