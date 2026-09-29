import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";

const DASAR =
  "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-tombol px-6 font-semibold transition-[background-color,border-color,transform] duration-150 ease-jg hover:-translate-y-px active:translate-y-0 active:scale-[0.98]";

const VARIAN = {
  primer: "bg-nila text-di-atas-nila hover:bg-nila-tekan",
  sekunder: "border-[1.5px] border-garis-input text-tinta hover:border-tinta",
  /* Hanya di blok berlatar nila: kebalikan tombol primer. */
  terbalik: "bg-di-atas-nila text-nila hover:bg-kain-2",
} as const;

/**
 * Tombol-tautan. Tautan http(s) dianggap eksternal: tab baru + ikon panah,
 * supaya pengunjung tahu mereka akan meninggalkan situs (WhatsApp, Google Form).
 */
export function Tombol({
  href,
  varian = "primer",
  className = "",
  children,
}: {
  href: string;
  varian?: keyof typeof VARIAN;
  className?: string;
  children: React.ReactNode;
}) {
  const kelas = `${DASAR} ${VARIAN[varian]} ${className}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={kelas}>
        {children}
        <ArrowUpRightIcon size={18} aria-hidden="true" />
        <span className="sr-only">(tab baru)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={kelas}>
      {children}
    </Link>
  );
}
