import { redirect } from "next/navigation";

import { SubmitButton } from "@/components/forms/submit-button";
import { AppShell } from "@/components/layout/app-shell";
import { Alert } from "@/components/notifications/alert";
import { getPlanLabel, getPlanLimits } from "@/lib/billing/entitlements";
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

function getStatusBadgeClass(status?: string | null) {
  if (["active", "trialing"].includes(status ?? "")) {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }

  if (["past_due", "unpaid", "incomplete", "incomplete_expired"].includes(status ?? "")) {
    return "border-red-200 bg-red-50 text-red-700";
  }

  if (["canceled", "cancelled"].includes(status ?? "")) {
    return "border-amber-200 bg-amber-50 text-amber-700";
  }

  return "border-zinc-200 bg-zinc-50 text-zinc-700";
}

function getBillingStatusAlert(status?: string | null) {
  if (!status) {
    return null;
  }

  if (["past_due", "unpaid", "incomplete", "incomplete_expired"].includes(status)) {
    return {
      message:
        "Billing needs attention. Update your payment method in Customer Portal to keep the subscription active.",
      variant: "error" as const,
    };
  }

  if (["canceled", "cancelled"].includes(status)) {
    return {
      message:
        "This subscription is canceled. You can start a new checkout if you want to re-subscribe.",
      variant: "warning" as const,
    };
  }

  return null;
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
  const planLabel = getPlanLabel(subscription);
  const planLimits = getPlanLimits(subscription);
  const billingStatusAlert = getBillingStatusAlert(subscription?.status);

  return (
    <AppShell
      avatarUrl={profile.avatar_url}
      email={user.email ?? ""}
      name={profile.full_name}
      planLabel={planLabel}
    >
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold text-zinc-950">Billing</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Manage the Stripe subscription connected to this account.
        </p>

        {params.checkout === "success" ? (
          <Alert className="mt-6" variant="success">
            Checkout completed. Subscription status is synced from Stripe.
          </Alert>
        ) : null}
        {params.checkout === "cancelled" ? (
          <Alert className="mt-6" variant="warning">
            Checkout was cancelled.
          </Alert>
        ) : null}
        {params.error === "no_customer" ? (
          <Alert className="mt-6" variant="error">
            Create a subscription before opening the billing portal.
          </Alert>
        ) : null}
        {billingStatusAlert ? (
          <Alert className="mt-6" variant={billingStatusAlert.variant}>
            {billingStatusAlert.message}
          </Alert>
        ) : null}
        {hasActiveSubscription ? (
          <Alert className="mt-6" variant="success">
            Pro is active. Checkout is hidden for this account; use Customer
            Portal to update payment details or cancel.
          </Alert>
        ) : null}

        <section className="mt-8 rounded-lg border border-zinc-200 bg-white p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium uppercase text-zinc-500">
                Current plan
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-zinc-950">
                {planLabel}
              </h2>
              <p className="mt-1 text-sm text-zinc-600">
                {hasActiveSubscription
                  ? "Paid subscription benefits are available."
                  : "Upgrade when this product needs paid plan access."}
              </p>
            </div>
            <span
              className={`w-fit rounded-md border px-2 py-1 text-xs font-medium capitalize ${getStatusBadgeClass(subscription?.status)}`}
            >
              {normalizeStatus(subscription?.status)}
            </span>
          </div>

          <dl className="mt-6 grid gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">
                Projects
              </dt>
              <dd className="mt-1 text-sm text-zinc-950">
                Up to {planLimits.maxProjects}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">
                Team members
              </dt>
              <dd className="mt-1 text-sm text-zinc-950">
                Up to {planLimits.maxTeamMembers}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">
                Stripe customer
              </dt>
              <dd className="mt-1 text-sm text-zinc-950">
                {hasBillingCustomer ? "Connected" : "Not connected"}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-zinc-500">
                Current period ends
              </dt>
              <dd className="mt-1 text-sm text-zinc-950">
                {formatDate(subscription?.current_period_end ?? null)}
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
            {hasBillingCustomer ? (
              <form action="/api/stripe/portal" method="post">
                <SubmitButton
                  className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
                  pendingText="Opening portal..."
                >
                  Manage billing
                </SubmitButton>
              </form>
            ) : null}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
