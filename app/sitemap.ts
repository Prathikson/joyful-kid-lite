import type { MetadataRoute } from "next";
import { SITE } from "@/lib/content";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/booking", "/privacy", "/terms", "/refunds"].map((p) => ({ url: SITE.url + p, priority: !p ? 1 : p === "/booking" ? 0.9 : 0.4 }));
}
