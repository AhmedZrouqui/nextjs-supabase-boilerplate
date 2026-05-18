import type { Metadata } from "next";
import Link from "next/link";

import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { PageHero } from "@/components/marketing/page-hero";
import { featureCards } from "@/lib/marketing/content";
import { absoluteUrl } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore the auth, billing, email, SEO, storage, and agent-ready features included in the SaaS boilerplate.",
  alternates: {
    canonical: absoluteUrl("/features"),
  },
};

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <MarketingHeader />
      <PageHero
        body="Everything here is meant to remove repetitive setup, keep generated code consistent, and give you a reliable base for a small SaaS product."
        eyebrow="Features"
        title="Core SaaS workflows already connected."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((feature) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-5"
              key={feature.title}
            >
              <h2 className="text-lg font-semibold text-zinc-950">
                {feature.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-12 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold text-zinc-950">
              Start with working infrastructure.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">
              Use the boilerplate as the base, then generate product-specific
              routes, tables, and workflows with fewer setup detours.
            </p>
          </div>
          <Link
            className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800"
            href="/sign-up"
          >
            Start free
          </Link>
        </div>
      </section>
      <MarketingFooter />
    </main>
  );
}
