import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

const PAGES = ["", "/opportunities", "/organisations", "/how-it-works", "/for-organisations", "/trust", "/about", "/mission", "/impact", "/faq", "/contact", "/case-study", "/privacy", "/terms", "/signup", "/verify"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: p === "/opportunities" ? "daily" : "monthly", priority: p === "" ? 1 : 0.6 }));
}
