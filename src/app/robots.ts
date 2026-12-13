import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/toolkit/vault"],
    },
    sitemap: "https://skillshift.work/sitemap.xml",
  };
}
