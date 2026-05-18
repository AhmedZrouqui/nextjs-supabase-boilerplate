import { redirect } from "next/navigation";

import { SubmitButton } from "@/components/forms/submit-button";
import { AppShell } from "@/components/layout/app-shell";
import { getPlanLabel } from "@/lib/billing/entitlements";
import { requireUser } from "@/lib/auth/redirects";
import {
  getBillingStateForUser,
  isActiveSubscription,
} from "@/lib/billing/subscription";

export default async function UpgradePage() {
  const { supabase, user, profile } = await requireUser();

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  const { billingCustomer, subscription } = await getBillingStateForUser(
    supabase,
    user.id,
  );

  if (isActiveSubscription(subscription)) {
    redirect("/dashboard");
  }

  return (
    <AppShell
      avatarUrl={profile.avatar_url}
      email={user.email ?? ""}
      name={profile.full_name}
      planLabel={getPlanLabel(subscription)}
    >
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-zinc-500">Upgrade required</p>
        <h1 className="mt-2 text-2xl font-semibold text-zinc-950">
          Start a subscription to access this feature.
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          Premium routes can call `requireActiveSubscription()` and redirect here
          when the current account does not have an active or trialing
          subscription.
        </p>

        <section className="mt-8 rounded-lg border border-zinc-200 bg-white p-5">
          <h2 className="text-base font-semibold text-zinc-950">
            Subscription status
          </h2>
          <p className="mt-2 text-sm capitalize text-zinc-600">
            {subscription?.status?.replaceAll("_", " ") ?? "No subscription"}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <form action="/api/stripe/checkout" method="post">
              <SubmitButton
                className="rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                pendingText="Opening checkout..."
              >
                Upgrade to Pro
              </SubmitButton>
            </form>
            {billingCustomer?.stripe_customer_id ? (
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
