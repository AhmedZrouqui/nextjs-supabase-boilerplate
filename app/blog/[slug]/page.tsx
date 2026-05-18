import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/json-ld";
import { blogPosts, getBlogPost } from "@/lib/blog/posts";
import { absoluteUrl, siteConfig } from "@/lib/seo/site";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {};
  }

  const url = absoluteUrl(`/blog/${post.slug}`);

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: url,
    },
    keywords: post.keywords,
    openGraph: {
      description: post.description,
      publishedTime: post.date,
      title: post.title,
      type: "article",
      url,
    },
    twitter: {
      card: "summary_large_image",
      description: post.description,
      title: post.title,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const url = absoluteUrl(`/blog/${post.slug}`);

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          author: {
            "@type": "Organization",
            name: siteConfig.name,
          },
          datePublished: post.date,
          description: post.description,
          headline: post.title,
          mainEntityOfPage: url,
          publisher: {
            "@type": "Organization",
            name: siteConfig.name,
          },
          url,
        }}
      />

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Link className="text-sm font-medium text-emerald-700" href="/blog">
          Blog
        </Link>
        <p className="mt-8 text-sm font-medium text-zinc-500">
          {post.category} · {post.readingTime}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-normal text-zinc-950">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-zinc-600">
          {post.description}
        </p>

        <div className="mt-10 space-y-8 border-t border-zinc-200 pt-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold text-zinc-950">
                {section.heading}
              </h2>
              <p className="mt-3 text-base leading-8 text-zinc-600">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
