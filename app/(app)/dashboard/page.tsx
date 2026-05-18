import { redirect } from "next/navigation";

import { MetricCard } from "@/components/dashboard/metric-card";
import { AppShell } from "@/components/layout/app-shell";
import { getPlanLabel, getPlanLimits } from "@/lib/billing/entitlements";
import { getBillingStateForUser } from "@/lib/billing/subscription";
import { requireUser } from "@/lib/auth/redirects";

export default async function DashboardPage() {
  const { supabase, user, profile } = await requireUser();

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  const { subscription } = await getBillingStateForUser(supabase, user.id);
  const planLimits = getPlanLimits(subscription);

  return (
    <AppShell
      avatarUrl={profile.avatar_url}
      email={user.email ?? ""}
      name={profile.full_name}
      planLabel={getPlanLabel(subscription)}
    >
      <div className="max-w-5xl">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-zinc-950">Dashboard</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Your Nextjs - Stripe - Supabase starter is connected to Supabase Auth
            and profiles.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard
            description={`Current plan allows up to ${planLimits.maxProjects} projects.`}
            title="Projects"
            value={`${planLimits.maxProjects}`}
          />
          <MetricCard
            description="Stripe Checkout and Customer Portal are wired for subscriptions."
            title="Billing"
            value="Setup"
          />
          <MetricCard
            description="Account and workspace preferences can be added here."
            title="Settings"
            value="Ready"
          />
        </div>
      </div>
    </AppShell>
  );
}
