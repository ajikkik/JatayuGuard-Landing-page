import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * Prada HANYA muncul di sini dan di angka penting (design token §warna).
 * Satu CTA primer per layar — sisanya visually subordinate.
 */

type Ukuran = "sedang" | "besar";

const ukuranKelas: Record<Ukuran, string> = {
  // min-h 44px → memenuhi touch target minimum
  sedang: "min-h-11 px-5 text-sm",
  besar: "min-h-13 px-7 text-base",
};

type CtaProps = {
  children: ReactNode;
  ukuran?: Ukuran;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "className" | "children">;

export function CtaPrimer({
  children,
  ukuran = "sedang",
  className = "",
  ...props
}: CtaProps) {
  return (
    <Link
      {...props}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-kartu bg-prada font-medium text-malam transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--color-prada)_85%,white)] ${ukuranKelas[ukuran]} ${className}`}
    >
      {children}
    </Link>
  );
}

/** Sekunder di atas background gelap (Malam / Indigo). */
export function CtaSekunderGelap({
  children,
  ukuran = "sedang",
  className = "",
  ...props
}: CtaProps) {
  return (
    <Link
      {...props}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-kartu border border-mori/35 font-medium text-mori transition-colors duration-200 hover:border-mori/70 hover:bg-mori/8 ${ukuranKelas[ukuran]} ${className}`}
    >
      {children}
    </Link>
  );
}

/** Sekunder di atas background terang (Mori). */
export function CtaSekunderTerang({
  children,
  ukuran = "sedang",
  className = "",
  ...props
}: CtaProps) {
  return (
    <Link
      {...props}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-kartu border border-malam/25 font-medium text-malam transition-colors duration-200 hover:border-malam/60 hover:bg-malam/5 ${ukuranKelas[ukuran]} ${className}`}
    >
      {children}
    </Link>
  );
}
