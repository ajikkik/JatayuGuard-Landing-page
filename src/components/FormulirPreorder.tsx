import { PREORDER } from "@/lib/konten";
import { GFORM_PREORDER, WA_PREORDER } from "@/lib/site";
import { Tombol } from "./Tombol";

/**
 * Google Form tertanam. Selama GFORM_PREORDER kosong, yang tampil tombol
 * WhatsApp berpesan pre-order, bukan iframe kosong (PRD R04).
 * Google Form tidak menyesuaikan tingginya sendiri, jadi tingginya tetap.
 */
export function FormulirPreorder() {
  if (!GFORM_PREORDER) {
    return (
      <div className="rounded-kartu border border-garis bg-permukaan p-7 sm:p-9">
        <p className="max-w-[55ch] text-tinta-redup">{PREORDER.tanpaForm}</p>
        <Tombol href={WA_PREORDER} className="mt-6">
          {PREORDER.ctaTanpaForm}
        </Tombol>
      </div>
    );
  }

  const url = new URL(GFORM_PREORDER);
  url.searchParams.set("embedded", "true");

  return (
    <div>
      <iframe
        src={url.toString()}
        title="Formulir pre-order JatayuGuard"
        loading="lazy"
        /* Tinggi halaman pertama form terukur 29 Sep 2026: ~2000px di lebar
           358px, ~1590px di 700px. Halaman berikutnya bergulir di dalam iframe. */
        className="h-[2050px] w-full rounded-kartu border border-garis bg-permukaan sm:h-[1800px] md:h-[1650px]"
      />
      <a
        href={GFORM_PREORDER}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex min-h-11 items-center font-semibold text-nila underline underline-offset-4"
      >
        {PREORDER.formTabBaru}
      </a>
    </div>
  );
}
