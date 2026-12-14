import type { MetadataRoute } from "next";
import { SITE_URL, isDemoMode } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard", "/org", "/admin", "/check-in", "/verify/", "/demo", "/auth"] }],
    sitemap: isDemoMode() ? undefined : `${SITE_URL}/sitemap.xml`,
  };
}
