/**
 * Label tahapan membatik. Bukan "01 / 02 / 03" — nama section ikut mengajarkan
 * proses budaya yang dilindungi produk ini (konsep §3).
 */
export function Eyebrow({
  children,
  terang = false,
}: {
  children: string;
  terang?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-xs tracking-[0.22em] uppercase ${
        terang ? "text-malam-redup" : "text-mori-redup"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-8 ${terang ? "bg-garis-terang" : "bg-garis-gelap"}`}
      />
      {children}
    </p>
  );
}
