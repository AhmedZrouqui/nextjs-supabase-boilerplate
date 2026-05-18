import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      allow: [
        "/",
        "/features",
        "/services",
        "/pricing",
        "/about",
        "/contact",
        "/blog",
        "/privacy",
        "/terms",
      ],
      disallow: ["/dashboard", "/onboarding", "/settings", "/upgrade", "/api"],
      userAgent: "*",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
