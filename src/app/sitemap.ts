import type { MetadataRoute } from "next";
import { ALAMAT_SITUS } from "@/lib/site";

/**
 * sitemap.xml (konvensi file App Router).
 *
 * Isinya satu URL, karena situsnya memang satu halaman. Section Nglorod
 * sampai Dadi adalah anchor (#nyanting, #dadi, …), bukan halaman terpisah,
 * jadi tidak boleh didaftarkan sebagai entri sendiri — mendaftarkan anchor
 * membuat crawler melaporkan konten duplikat.
 *
 * lastModified diisi waktu build. Ini klaim yang jujur: halaman statis, jadi
 * satu-satunya saat isinya bisa berubah adalah saat ia dibangun ulang.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: ALAMAT_SITUS,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
