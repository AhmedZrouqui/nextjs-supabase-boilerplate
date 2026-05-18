import type { Metadata } from "next";
import Link from "next/link";

import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { PageHero } from "@/components/marketing/page-hero";
import { serviceCards } from "@/lib/marketing/content";
import { absoluteUrl } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Practical service packages for setting up, customizing, and launching SaaS products from the boilerplate.",
  alternates: {
    canonical: absoluteUrl("/services"),
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <MarketingHeader />
      <PageHero
        body="These service examples show how the boilerplate can become a real commercial SaaS offer. Replace them with your actual implementation packages."
        eyebrow="Services"
        title="From starter to working micro SaaS."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {serviceCards.map((service) => (
            <article
              className="rounded-lg border border-zinc-200 bg-white p-6"
              key={service.title}
            >
              <h2 className="text-xl font-semibold text-zinc-950">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                {service.body}
              </p>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((item) => (
                  <li className="flex gap-3 text-sm text-zinc-700" key={item}>
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-12 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Need a custom build?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-300">
              Use the contact page to turn these placeholders into a real
              implementation or support workflow.
            </p>
          </div>
          <Link
            className="inline-flex h-11 items-center justify-center rounded-md bg-white px-5 text-sm font-medium text-zinc-950 hover:bg-zinc-100"
            href="/contact"
          >
            Contact us
          </Link>
        </div>
      </section>
      <MarketingFooter />
    </main>
  );
}
