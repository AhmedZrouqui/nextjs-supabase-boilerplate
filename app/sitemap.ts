import type { MetadataRoute } from "next";

import { blogPosts } from "@/lib/blog/posts";
import { absoluteUrl } from "@/lib/seo/site";

const staticRoutes = [
  "/",
  "/features",
  "/services",
  "/pricing",
  "/about",
  "/contact",
  "/blog",
  "/privacy",
  "/terms",
  "/sign-up",
  "/sign-in",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      changeFrequency: route === "/blog" ? "weekly" as const : "monthly" as const,
      lastModified: now,
      priority: route === "/" ? 1 : 0.7,
      url: absoluteUrl(route),
    })),
    ...blogPosts.map((post) => ({
      changeFrequency: "monthly" as const,
      lastModified: new Date(post.date),
      priority: 0.8,
      url: absoluteUrl(`/blog/${post.slug}`),
    })),
  ];
}
