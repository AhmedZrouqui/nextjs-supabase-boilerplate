import Link from "next/link";
import { redirect } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { Alert } from "@/components/notifications/alert";
import { requireUser } from "@/lib/auth/redirects";
import { canUseFeature, getPlanLabel, getPlanLimits } from "@/lib/billing/entitlements";
import { getBillingStateForUser } from "@/lib/billing/subscription";

const sections = [
  {
    href: "/settings/profile",
    title: "Profile",
    body: "Update your name, avatar, password, and account data export.",
  },
  {
    href: "/settings/sessions",
    title: "Sessions",
    body: "Review the current session and sign out other devices.",
  },
  {
    href: "/settings/billing",
    title: "Billing",
    body: "Manage the Stripe subscription connected to this account.",
  },
];

export default async function SettingsHomePage() {
  const { supabase, user, profile } = await requireUser();

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  const { subscription } = await getBillingStateForUser(supabase, user.id);
  const planLabel = getPlanLabel(subscription);
  const planLimits = getPlanLimits(subscription);

  return (
    <AppShell
      avatarUrl={profile.avatar_url}
      email={user.email ?? ""}
      name={profile.full_name}
      planLabel={planLabel}
    >
      <div className="max-w-4xl">
        <h1 className="text-2xl font-semibold text-zinc-950">Settings</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Manage your profile, sessions, and billing from one place.
        </p>

        <Alert className="mt-6" variant="info">
          Current plan: {planLabel}. Max projects: {planLimits.maxProjects}.
          Max team members: {planLimits.maxTeamMembers}. AI exports:{" "}
          {canUseFeature(subscription, "ai_exports") ? "Enabled" : "Locked"}.
        </Alert>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {sections.map((section) => (
            <Link
              className="rounded-lg border border-zinc-200 bg-white p-5 transition hover:border-zinc-300 hover:bg-zinc-50"
              href={section.href}
              key={section.href}
            >
              <h2 className="text-base font-semibold text-zinc-950">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {section.body}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
