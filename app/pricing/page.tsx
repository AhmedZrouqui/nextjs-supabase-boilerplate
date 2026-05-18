import Link from "next/link";

import { Alert } from "@/components/notifications/alert";
import { SubmitButton } from "@/components/forms/submit-button";
import { getPlanLabel } from "@/lib/billing/entitlements";
import {
  getCurrentSubscription,
  isActiveSubscription,
} from "@/lib/billing/subscription";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Use the starter locally and customize it for your product.",
    features: [
      "Next.js App Router",
      "Supabase Auth and profiles",
      "Dashboard shell",
      "Legal and docs placeholders",
    ],
    cta: "View on GitHub",
    href: "https://github.com/ahmedzrouqui/nextjs-supabase-boilerplate",
    external: true,
  },
  {
    name: "Pro",
    price: "Configured in Stripe",
    description: "Use Stripe Checkout for a paid subscription flow.",
    features: [
      "Hosted Stripe Checkout",
      "Customer Portal",
      "Webhook subscription sync",
      "Billing guard helper",
    ],
    cta: "Upgrade to Pro",
    href: "/api/stripe/checkout",
    external: false,
  },
];

export default async function PricingPage() {
  const { user, subscription } = await getCurrentSubscription();
  const currentPlanLabel = getPlanLabel(subscription);
  const hasActiveSubscription = isActiveSubscription(subscription);

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link className="text-sm font-semibold" href="/">
          Nextjs - Stripe - Supabase
        </Link>
        <Link
          className="text-sm font-medium text-zinc-600 hover:text-zinc-950"
          href="/"
        >
          Home
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-zinc-500">Pricing</p>
          <h1 className="mt-3 text-4xl font-semibold text-zinc-950">
            Start free, wire Pro to Stripe.
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600">
            This page is intentionally simple. Replace the plan names, prices,
            and copy with your product offer before launch.
          </p>

          {user ? (
            <Alert className="mt-6" variant="info">
              Current plan: {currentPlanLabel}
              {hasActiveSubscription ? " - you are already on Pro." : "."}
            </Alert>
          ) : null}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {plans.map((plan) => {
            const isCurrentProPlan = plan.name === "Pro" && hasActiveSubscription;
            const ctaLabel = isCurrentProPlan
              ? "Manage billing"
              : plan.cta;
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
                    <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-medium text-zinc-700">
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

                {plan.external ? (
                  <a
                    className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800"
                    href={href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {ctaLabel}
                  </a>
                ) : isCurrentProPlan ? (
                  <Link
                    className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-md border border-zinc-300 px-5 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
                    href={href}
                  >
                    {ctaLabel}
                  </Link>
                ) : (
                  <form action={href} className="mt-8" method="post">
                    <SubmitButton
                      className="h-11 w-full rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800"
                      pendingText="Opening checkout..."
                    >
                      {ctaLabel}
                    </SubmitButton>
                  </form>
                )}
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
