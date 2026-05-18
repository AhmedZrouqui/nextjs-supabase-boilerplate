import type { Metadata } from "next";
import Link from "next/link";

import { SubmitButton } from "@/components/forms/submit-button";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { PageHero } from "@/components/marketing/page-hero";
import { Alert } from "@/components/notifications/alert";
import { pricingPlans } from "@/lib/marketing/content";
import { getPlanLabel } from "@/lib/billing/entitlements";
import {
  getCurrentSubscription,
  isActiveSubscription,
} from "@/lib/billing/subscription";
import { absoluteUrl } from "@/lib/seo/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Free and Pro pricing placeholders for the SaaS boilerplate, wired to the included Stripe billing flow.",
  alternates: {
    canonical: absoluteUrl("/pricing"),
  },
};

export default async function PricingPage() {
  const { user, subscription } = await getCurrentSubscription();
  const currentPlanLabel = getPlanLabel(subscription);
  const hasActiveSubscription = isActiveSubscription(subscription);

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <MarketingHeader isSignedIn={Boolean(user)} />
      <PageHero
        body="Use these Free and Pro plans as real working placeholders. Replace the names, limits, and offer with your product's actual pricing before launch."
        eyebrow="Pricing"
        title="Start free, upgrade through Stripe."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        {user ? (
          <Alert className="mb-8" variant="info">
            Current plan: {currentPlanLabel}
            {hasActiveSubscription ? " - you are already on Pro." : "."}
          </Alert>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2">
          {pricingPlans.map((plan) => {
            const isPro = plan.name === "Pro";
            const isCurrentProPlan = isPro && hasActiveSubscription;
            const ctaLabel = isCurrentProPlan ? "Manage billing" : plan.cta;
            const href = isCurrentProPlan ? "/settings/billing" : plan.href;

            return (
              <section
                className="rounded-lg border border-zinc-200 bg-white p-6"
                key={plan.name}
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold text-zinc-950">
                    {plan.name}
                  </h2>
                  {isCurrentProPlan ? (
                    <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                      Current plan
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-3xl font-semibold text-zinc-950">
                  {plan.price}
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-3 text-sm text-zinc-700">
                  {plan.features.map((feature) => (
                    <li className="flex gap-2" key={feature}>
                      <span className="mt-1 h-2 w-2 rounded-full bg-zinc-950" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {isPro && !isCurrentProPlan ? (
                  <form action={href} className="mt-8" method="post">
                    <SubmitButton
                      className="h-11 w-full rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800"
                      pendingText="Opening checkout..."
                    >
                      {ctaLabel}
                    </SubmitButton>
                  </form>
                ) : (
                  <Link
                    className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800"
                    href={href}
                  >
                    {ctaLabel}
                  </Link>
                )}
              </section>
            );
          })}
        </div>
      </section>
      <MarketingFooter />
    </main>
  );
}
