import { MetadataRoute } from "next";

// One page: section anchors (#projects, ...) are not separate URLs for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://nikoslefakis.vercel.app",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
