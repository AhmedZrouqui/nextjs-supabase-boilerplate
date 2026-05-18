import { redirect } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { PageNotification } from "@/components/notifications/page-notification";
import { SessionManagement } from "@/components/settings/session-management";
import { getPlanLabel } from "@/lib/billing/entitlements";
import { getBillingStateForUser } from "@/lib/billing/subscription";
import {
  signOutAllSessionsAction,
  signOutOtherSessionsAction,
} from "@/lib/auth/actions";
import { requireUser } from "@/lib/auth/redirects";

type SessionsPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
};

function formatDate(value: number | string | null | undefined) {
  if (!value) {
    return "Not available";
  }

  const date = typeof value === "number" ? new Date(value * 1000) : new Date(value);

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default async function SessionsPage({ searchParams }: SessionsPageProps) {
  const { supabase, user, profile } = await requireUser();
  const params = await searchParams;

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  const { subscription } = await getBillingStateForUser(supabase, user.id);
  const { data } = await supabase.auth.getSession();
  const providers =
    user.identities?.map((identity) => identity.provider).filter(Boolean) ?? [];

  return (
    <AppShell
      avatarUrl={profile.avatar_url}
      email={user.email ?? ""}
      name={profile.full_name}
      planLabel={getPlanLabel(subscription)}
    >
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold text-zinc-950">
          Sessions and devices
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Review the current Supabase session and revoke sessions on other
          devices.
        </p>

        <PageNotification error={params.error} message={params.message} />

        <div className="mt-8">
          <SessionManagement
            actions={{
              signOutAllSessions: signOutAllSessionsAction,
              signOutOtherSessions: signOutOtherSessionsAction,
            }}
            currentSession={{
              authMethod:
                user.app_metadata.provider?.toString() ?? providers[0] ?? "email",
              expiresAt: formatDate(data.session?.expires_at),
              lastSignInAt: formatDate(user.last_sign_in_at),
              providers,
            }}
          />
        </div>
      </div>
    </AppShell>
  );
}
