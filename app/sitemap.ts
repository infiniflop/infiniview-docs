import type { MetadataRoute } from "next";
import { FLAT_NAV } from "@/components/nav-config";
import { origin } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  // All articles were rewritten on this date.
  return FLAT_NAV.map(({ href }) => ({ url: origin + href, lastModified: "2026-12-30" }));
}
