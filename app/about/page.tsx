import type { Metadata } from "next";

import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { PageHero } from "@/components/marketing/page-hero";
import { companyValues } from "@/lib/marketing/content";
import { absoluteUrl } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn why this SaaS boilerplate exists and how it helps AI-assisted teams start from a cleaner foundation.",
  alternates: {
    canonical: absoluteUrl("/about"),
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <MarketingHeader />
      <PageHero
        body="The boilerplate exists to make the first hours of a micro SaaS build less repetitive, especially when AI agents are generating the next layer of product code."
        eyebrow="About"
        title="A practical SaaS foundation for builders."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1fr]">
        <div>
          <p className="text-sm font-medium text-emerald-700">Why it exists</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-zinc-950">
            Agentic AI is faster when the foundation is clear.
          </h2>
        </div>
        <div className="space-y-5 text-sm leading-7 text-zinc-600">
          <p>
            Most small SaaS products need the same early pieces: auth, profile
            settings, protected routes, billing, email, SEO, legal pages,
            database policies, and deployment checks. Rebuilding that from
            scratch slows down product discovery.
          </p>
          <p>
            This starter gives those pieces stable names and predictable
            folders. That matters for humans and AI agents: both can make better
            changes when the project has clear conventions.
          </p>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-14 sm:px-6 md:grid-cols-3">
          {companyValues.map((value) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-5"
              key={value.title}
            >
              <h2 className="text-lg font-semibold text-zinc-950">
                {value.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                {value.body}
              </p>
            </article>
          ))}
        </div>
      </section>
      <MarketingFooter />
    </main>
  );
}
