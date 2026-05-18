import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import { blogPosts } from "@/lib/blog/posts";
import { absoluteUrl, siteConfig } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides for building, launching, and operating small SaaS products with Next.js, Stripe, and Supabase.",
  alternates: {
    canonical: absoluteUrl("/blog"),
  },
  openGraph: {
    description:
      "Guides for building, launching, and operating small SaaS products with Next.js, Stripe, and Supabase.",
    title: "Blog",
    type: "website",
    url: absoluteUrl("/blog"),
  },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          description: metadata.description,
          name: `${siteConfig.name} Blog`,
          url: absoluteUrl("/blog"),
        }}
      />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link className="text-sm font-semibold" href="/">
          {siteConfig.name}
        </Link>
        <Link className="text-sm font-medium text-zinc-600 hover:text-zinc-950" href="/sign-up">
          Start free
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-sm font-medium text-emerald-700">Blog</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-normal text-zinc-950">
          SaaS launch guides for builders using AI agents.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600">
          Placeholder articles are included to show a complete SEO-friendly blog
          structure. Replace them with your product content.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-5"
              key={post.slug}
            >
              <p className="text-xs font-medium uppercase text-zinc-500">
                {post.category}
              </p>
              <h2 className="mt-3 text-lg font-semibold text-zinc-950">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                {post.description}
              </p>
              <p className="mt-5 text-xs text-zinc-500">
                {post.readingTime} · {post.date}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
