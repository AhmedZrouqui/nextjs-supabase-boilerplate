import type { Metadata } from "next";

import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { PageHero } from "@/components/marketing/page-hero";
import { PageNotification } from "@/components/notifications/page-notification";
import { ContactForm } from "@/components/marketing/contact-form";
import { absoluteUrl } from "@/lib/seo/site";
import { submitContactAction } from "./actions";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the team about setup help, SaaS customization, launch readiness, or implementation support.",
  alternates: {
    canonical: absoluteUrl("/contact"),
  },
};

type ContactPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <MarketingHeader />
      <PageHero
        body="Use this working contact form for product inquiries, setup help, implementation requests, or support. It sends through Resend when configured."
        eyebrow="Contact"
        title="Talk to us about your SaaS build."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.7fr_1fr]">
        <aside>
          <h2 className="text-2xl font-semibold text-zinc-950">
            Good reasons to reach out
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-6 text-zinc-600">
            <p>Setup help for Supabase, Stripe, Resend, or deployment.</p>
            <p>Custom feature implementation on top of the starter.</p>
            <p>Launch readiness review before inviting early users.</p>
          </div>
          <div className="mt-8 rounded-lg border border-zinc-200 bg-zinc-50 p-5">
            <p className="text-sm font-semibold text-zinc-950">Response target</p>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Replace this copy with your actual support promise before launch,
              such as one business day for paid customers.
            </p>
          </div>
        </aside>

        <div className="rounded-lg border border-zinc-200 bg-white p-5">
          <PageNotification error={params.error} message={params.message} />
          <ContactForm action={submitContactAction} />
        </div>
      </section>
      <MarketingFooter />
    </main>
  );
}
