import { redirect } from "next/navigation";

import { SubmitButton } from "@/components/forms/submit-button";
import { AppShell } from "@/components/layout/app-shell";
import { requireUser } from "@/lib/auth/redirects";
import {
  getBillingStateForUser,
  isActiveSubscription,
} from "@/lib/billing/subscription";

type BillingPageProps = {
  searchParams: Promise<{
    checkout?: string;
    error?: string;
  }>;
};

function formatDate(value: string | null) {
  if (!value) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function normalizeStatus(status?: string) {
  if (!status) {
    return "No subscription";
  }

  return status.replaceAll("_", " ");
}

export default async function BillingPage({ searchParams }: BillingPageProps) {
  const { supabase, user, profile } = await requireUser();
  const params = await searchParams;

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  const { billingCustomer, subscription } = await getBillingStateForUser(
    supabase,
    user.id,
  );

  const hasBillingCustomer = Boolean(billingCustomer?.stripe_customer_id);
  const hasActiveSubscription = isActiveSubscription(subscription);

  return (
    <AppShell
      avatarUrl={profile.avatar_url}
      email={user.email ?? ""}
      name={profile.full_name}
    >
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold text-zinc-950">Billing</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Manage the Stripe subscription connected to this account.
        </p>

        {params.checkout === "success" ? (
          <p className="mt-6 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            Checkout completed. Subscription status is synced from Stripe.
          </p>
        ) : null}
        {params.checkout === "cancelled" ? (
          <p className="mt-6 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
            Checkout was cancelled.
          </p>
        ) : null}
        {params.error === "no_customer" ? (
          <p className="mt-6 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            Create a subscription before opening the billing portal.
          </p>
        ) : null}

        <section className="mt-8 rounded-lg border border-zinc-200 bg-white p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-zinc-950">
                Subscription
              </h2>
              <p className="mt-1 text-sm capitalize text-zinc-600">
                {normalizeStatus(subscription?.status)}
              </p>
            </div>
            <span className="w-fit rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium capitalize text-zinc-700">
              {subscription?.status ?? "none"}
            </span>
          </div>

          <dl className="mt-6 grid gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">
                Current period ends
              </dt>
              <dd className="mt-1 text-sm text-zinc-950">
                {formatDate(subscription?.current_period_end ?? null)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">
                Price
              </dt>
              <dd className="mt-1 text-sm text-zinc-950">
                {subscription?.stripe_price_id ?? "Not available"}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {hasActiveSubscription ? null : (
              <form action="/api/stripe/checkout" method="post">
                <SubmitButton
                  className="rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                  pendingText="Opening checkout..."
                >
                  Upgrade to Pro
                </SubmitButton>
              </form>
            )}
            <form action="/api/stripe/portal" method="post">
              <SubmitButton
                className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:text-zinc-400"
                disabled={!hasBillingCustomer}
                pendingText="Opening portal..."
              >
                Manage billing
              </SubmitButton>
            </form>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
