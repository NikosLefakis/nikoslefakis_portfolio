import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// One page: section anchors (#projects, ...) are not separate URLs for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/assets/profile.webp`, `${SITE_URL}/assets/docveo.webp`, `${SITE_URL}/assets/formarep.webp`],
    },
  ];
}
