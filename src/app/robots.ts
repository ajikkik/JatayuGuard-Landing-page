import type { MetadataRoute } from "next";
import { ALAMAT_SITUS } from "@/lib/site";

/**
 * robots.txt (konvensi file App Router).
 *
 * Situs ini satu halaman dan seluruhnya publik, jadi tidak ada yang perlu
 * ditutup. Yang dikerjakan file ini justru menunjuk ke sitemap: tanpa itu
 * crawler harus menebak alamatnya.
 *
 * /api/ tetap dilarang. Bukan demi rahasia — endpoint kontak memang tidak
 * berisi apa pun untuk dibaca — melainkan supaya crawler tidak menghabiskan
 * jatah crawl pada route yang hanya menerima POST.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${ALAMAT_SITUS}/sitemap.xml`,
  };
}
