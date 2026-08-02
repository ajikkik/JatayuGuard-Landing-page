"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { daftarkanLenis } from "@/lib/lenis";
import { useHematGerak } from "@/lib/useHematGerak";

/**
 * Mesin scroll — fisika scroll halaman (konsep §2).
 *
 * Setelan sengaja "sabar/berat", bukan default yang licin.
 *
 * PENTING — `duration` TIDAK boleh diletakkan di opsi konstruktor.
 * Lenis meneruskan `options.duration` ke SETIAP gulungan wheel, dan di
 * Animate.advance() cabang duration+easing dievaluasi lebih dulu daripada
 * cabang lerp. Akibatnya memasang duration di konstruktor membuat `lerp`
 * diabaikan total dan scroll justru terasa seperti default.
 * Konsep menyebut duration "dipakai untuk scrollTo manual" — maksud itu
 * dicapai dengan memberikannya per pemanggilan scrollTo di bawah, bukan
 * lewat konstruktor.
 *
 * Non-negotiable (brief §8): kalau prefers-reduced-motion aktif, Lenis TIDAK
 * di-init sama sekali dan halaman memakai scroll native. Bukan sekadar
 * memperpendek durasi — smooth scroll custom memang penyebab mual bagi
 * sebagian pengguna, jadi harus benar-benar absen.
 *
 * Lenis tetap menggerakkan scroll position asli dokumen, jadi Scroll Observer
 * anime.js di komponen Ungkap ikut terbaca tanpa perlu jembatan tambahan.
 */
export function MesinScroll() {
  const hematGerak = useHematGerak();

  useEffect(() => {
    if (hematGerak) return;

    const lenis = new Lenis({
      /* Makin KECIL lerp, makin lambat & meresap gerakannya.
         Default Lenis 0.1. Nilai 0.09 dari konsep hampir tidak terasa bedanya,
         jadi diturunkan lagi supaya kesan "sabar/berat" benar-benar terbaca.
         Rentang enak untuk disetel: 0.05 (sangat lambat) – 0.1 (default). */
      lerp: 0.06,
      /* Default 1. Makin kecil, makin sedikit jarak per putaran roda. */
      wheelMultiplier: 0.8,
      autoRaf: true,
      /* Jangan haluskan scroll di dalam elemen yang memang punya scroll
         sendiri, supaya tidak berebut kendali. */
      prevent: (node) => node.hasAttribute?.("data-scroll-sendiri") ?? false,
    });

    /* Anchor (#nyelup dst.) diarahkan lewat Lenis supaya lompatannya ikut
       halus, bukan patah seperti scroll native. */
    const keAnchor = (e: MouseEvent) => {
      const tautan = (e.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!tautan) return;

      const id = tautan.getAttribute("href");
      if (!id || id === "#") return;

      const sasaran = document.querySelector(id);
      if (!sasaran) return;

      e.preventDefault();
      /* duration 1.4 dari konsep dipakai DI SINI — hanya untuk lompatan
         anchor, tanpa mengganggu rasa scroll roda. */
      lenis.scrollTo(sasaran as HTMLElement, {
        offset: -64, // tinggi navbar
        duration: 1.4,
      });
      /* URL tetap diperbarui supaya tautan bisa dibagikan & tombol Back jalan */
      history.pushState(null, "", id);
    };

    document.addEventListener("click", keAnchor);

    /* Diumumkan supaya ScrollTrigger bisa disinkronkan tanpa MesinScroll
       perlu mengenal GSAP sama sekali. */
    daftarkanLenis(lenis);

    return () => {
      document.removeEventListener("click", keAnchor);
      daftarkanLenis(null);
      lenis.destroy();
    };
  }, [hematGerak]);

  return null;
}
