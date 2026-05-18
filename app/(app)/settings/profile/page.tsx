import { redirect } from "next/navigation";

import {
  deleteAccountAction,
  updatePasswordAction,
  updateProfileAction,
} from "@/lib/auth/actions";
import { AppShell } from "@/components/layout/app-shell";
import { PageNotification } from "@/components/notifications/page-notification";
import { DangerZone } from "@/components/settings/danger-zone";
import { ProfileSettingsForms } from "@/components/settings/profile-settings-forms";
import { getPlanLabel } from "@/lib/billing/entitlements";
import { getBillingStateForUser } from "@/lib/billing/subscription";
import { requireUser } from "@/lib/auth/redirects";

type ProfileSettingsPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
};

export default async function ProfileSettingsPage({
  searchParams,
}: ProfileSettingsPageProps) {
  const { supabase, user, profile } = await requireUser();
  const params = await searchParams;

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  const { subscription } = await getBillingStateForUser(supabase, user.id);

  return (
    <AppShell
      avatarUrl={profile.avatar_url}
      email={user.email ?? ""}
      name={profile.full_name}
      planLabel={getPlanLabel(subscription)}
    >
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold text-zinc-950">
          Profile settings
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Manage the user profile connected to your Supabase account.
        </p>

        <PageNotification error={params.error} message={params.message} />

        <ProfileSettingsForms
          actions={{
            updateProfile: updateProfileAction,
            updatePassword: updatePasswordAction,
          }}
          defaults={{
            fullName: profile.full_name ?? "",
            avatarUrl: profile.avatar_url ?? "",
          }}
        />

        <DangerZone deleteAccount={deleteAccountAction} />
      </div>
    </AppShell>
  );
}
