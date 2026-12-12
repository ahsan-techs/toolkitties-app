import type { MetadataRoute } from "next";

// Every crawler is allowed everywhere. Search and answer engines can read and cite the site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://toolkitties.com/sitemap.xml",
    host: "https://toolkitties.com",
  };
}
