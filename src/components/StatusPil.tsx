import { CheckCircleIcon, WarningIcon, WarningOctagonIcon } from "@phosphor-icons/react/dist/ssr";
import type { Status } from "@/lib/risiko";

/* Nama kelas ditulis utuh supaya terbaca pemindai Tailwind. */
const GAYA = {
  aman: { kelas: "latar-aman text-aman", Ikon: CheckCircleIcon, label: "AMAN" },
  waspada: { kelas: "latar-waspada text-waspada", Ikon: WarningIcon, label: "WASPADA" },
  bahaya: { kelas: "latar-bahaya text-bahaya", Ikon: WarningOctagonIcon, label: "BAHAYA" },
} as const;

/** Status selalu ikon + kata, tidak pernah warna saja. */
export function StatusPil({ status }: { status: Status }) {
  const { kelas, Ikon, label } = GAYA[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold tracking-wide ${kelas}`}
    >
      <Ikon size={16} weight="bold" aria-hidden="true" />
      {label}
    </span>
  );
}
