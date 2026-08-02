import type Lenis from "lenis";

/**
 * Registry instance Lenis.
 *
 * Alasannya: ScrollTrigger perlu diberi tahu setiap kali Lenis menggerakkan
 * posisi scroll, tapi MesinScroll tidak boleh mengimpor GSAP. Kalau ia
 * mengimpor, GSAP ikut masuk bundle di semua halaman — padahal ia hanya
 * dipakai satu komponen. Registry ini memutus ketergantungan itu: MesinScroll
 * mendaftar, komponen yang butuh berlangganan.
 *
 * Saat prefers-reduced-motion aktif, Lenis memang tidak pernah dibuat dan
 * nilainya tetap null — pelanggan harus tahan menghadapi itu.
 */

let aktif: Lenis | null = null;
const pendengar = new Set<(l: Lenis | null) => void>();

export function daftarkanLenis(instance: Lenis | null) {
  aktif = instance;
  for (const f of pendengar) f(instance);
}

/** Memanggil `f` segera dengan nilai saat ini, lalu setiap kali berubah. */
export function langgananLenis(f: (l: Lenis | null) => void) {
  f(aktif);
  pendengar.add(f);
  return () => {
    pendengar.delete(f);
  };
}
