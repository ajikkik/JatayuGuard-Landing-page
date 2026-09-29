import type { MetadataRoute } from "next";
import { ALAMAT_SITUS } from "@/lib/site";

/**
 * sitemap.xml. lastModified = waktu build: halaman statis hanya berubah saat
 * dibangun ulang.
 */
const RUTE = [
  { path: "", priority: 1 },
  { path: "/produk", priority: 0.8 },
  { path: "/institusi", priority: 0.8 },
  { path: "/pre-order", priority: 0.9 },
  { path: "/panduan", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return RUTE.map((r) => ({
    url: `${ALAMAT_SITUS}${r.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
