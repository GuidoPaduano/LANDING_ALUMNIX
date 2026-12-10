import type { MetadataRoute } from "next"
import { canIndex, siteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  // No inventar una fecha de actualización en cada build.
  return canIndex() ? [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }] : []
}
