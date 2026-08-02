"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { animate, stagger } from "animejs";
import { DURASI, EASE_CANTING, JEDA_URUT } from "@/lib/gerak";
import { useHematGerak } from "@/lib/useHematGerak";

/**
 * Pengungkap saat scroll — per section (konsep §2: "scroll-triggered per
 * section, bukan semua animasi jalan bareng dari awal").
 *
 * Pemicunya IntersectionObserver, animasinya tetap anime.js.
 *
 * Kenapa bukan Scroll Observer anime.js: ambang batasnya ditulis sebagai
 * string "<container> <target>" — container lebih dulu, urutan yang mudah
 * tertukar. Salah tulis satu kali membuat SELURUH konten halaman tidak pernah
 * muncul, dan kesalahan itu tidak terdeteksi oleh typecheck maupun lint.
 * IntersectionObserver punya semantik yang jauh lebih sulit disalahartikan,
 * dan kegagalannya tidak diam-diam.
 *
 * Cara state awal disembunyikan sama pentingnya:
 * konten dirender NORMAL di HTML. Yang menyembunyikannya adalah CSS yang
 * bergantung pada class `.gerak` di <html>, dan class itu hanya dipasang oleh
 * skrip inline di layout kalau JavaScript hidup DAN pengguna tidak meminta
 * reduced motion.
 *
 * Jangan pernah menyembunyikan konten lewat CSS yang butuh JS untuk
 * memunculkannya kembali.
 */
export function Ungkap({
  children,
  className,
  sebagai: Tag = "div",
  /** Ungkap anak-anaknya satu per satu, bukan blok ini sebagai satu kesatuan. */
  berurut = false,
}: {
  children: ReactNode;
  className?: string;
  sebagai?: ElementType;
  berurut?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const hematGerak = useHematGerak();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const sasaran: HTMLElement[] = berurut
      ? (Array.from(el.children) as HTMLElement[])
      : [el];

    const paksaTerlihat = () => {
      for (const s of sasaran) {
        s.style.opacity = "1";
        s.style.transform = "none";
      }
    };

    /* Reduced motion, atau browser tanpa IntersectionObserver: tampilkan saja.
       Diperlukan juga kalau pengguna mengubah setelan sistem setelah halaman
       dimuat — class .gerak sudah terlanjur terpasang. */
    if (hematGerak || typeof IntersectionObserver === "undefined") {
      paksaTerlihat();
      return;
    }

    let anim: ReturnType<typeof animate> | null = null;
    let sudah = false;

    const ungkap = () => {
      if (sudah) return;
      sudah = true;
      bersihkanPemicu();

      try {
        anim = animate(sasaran, {
          opacity: [0, 1],
          y: [22, 0],
          duration: DURASI.lambat,
          delay: berurut ? stagger(JEDA_URUT) : 0,
          ease: EASE_CANTING,
        });
      } catch {
        /* Konten TIDAK BOLEH ikut hilang kalau animasi gagal. Lebih baik
           tampil tanpa animasi daripada tidak tampil sama sekali. */
        paksaTerlihat();
      }
    };

    /* Pemeriksaan manual — sinkron, tanpa bergantung pada apa pun.
       Terpicu saat tepi atas elemen mencapai 85% tinggi viewport.
       Sengaja TIDAK memeriksa tepi bawah: elemen yang sudah terlewat jauh di
       atas layar juga harus dianggap terungkap. Tanpa ini, lompatan anchor ke
       bagian bawah halaman akan meninggalkan blok-blok di atasnya tetap
       tersembunyi. */
    const cekPosisi = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.85) ungkap();
    };

    /* Tiga pemicu berlapis. Kegagalan salah satunya tidak boleh membuat konten
       hilang permanen — pelajaran dari versi sebelumnya, di mana satu ambang
       batas yang salah tulis menyembunyikan seluruh isi halaman. */
    const pengamat =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entri) => {
              if (entri.some((e) => e.isIntersecting)) ungkap();
            },
            { rootMargin: "999px 0px -15% 0px", threshold: 0 },
          )
        : null;

    function bersihkanPemicu() {
      pengamat?.disconnect();
      window.removeEventListener("scroll", cekPosisi);
      window.removeEventListener("resize", cekPosisi);
    }

    pengamat?.observe(el);
    window.addEventListener("scroll", cekPosisi, { passive: true });
    window.addEventListener("resize", cekPosisi, { passive: true });
    cekPosisi(); // elemen yang sudah terlihat saat halaman dimuat

    return () => {
      bersihkanPemicu();
      anim?.revert();
    };
  }, [hematGerak, berurut]);

  const props = berurut ? { "data-ungkap-anak": "" } : { "data-ungkap": "" };

  return (
    <Tag ref={ref} className={className} {...props}>
      {children}
    </Tag>
  );
}
