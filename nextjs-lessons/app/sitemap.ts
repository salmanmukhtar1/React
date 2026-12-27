import type { MetadataRoute } from "next";

const site = process.env.SITE_URL ?? "http://localhost:3000";

// creates /sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/players", "/players/1", "/players/2", "/players/3"].map((path) => ({ url: site + path }));
}
