import { redirect } from "next/navigation";

import {
  updatePasswordAction,
  updateProfileAction,
} from "@/lib/auth/actions";
import { AppShell } from "@/components/layout/app-shell";
import { ProfileSettingsForms } from "@/components/settings/profile-settings-forms";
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
  const { user, profile } = await requireUser();
  const params = await searchParams;

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  return (
    <AppShell
      avatarUrl={profile.avatar_url}
      email={user.email ?? ""}
      name={profile.full_name}
    >
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold text-zinc-950">
          Profile settings
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Manage the user profile connected to your Supabase account.
        </p>

        {params.error ? (
          <p className="mt-6 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {params.error}
          </p>
        ) : null}
        {params.message ? (
          <p className="mt-6 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            {params.message}
          </p>
        ) : null}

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

        <section className="mt-6 rounded-lg border border-red-200 bg-red-50 p-5">
          <h2 className="text-base font-semibold text-red-950">Delete account</h2>
          <p className="mt-1 text-sm leading-6 text-red-800">
            Account deletion is intentionally not wired in the starter. A real
            implementation should confirm intent, delete or anonymize product
            data, and call the Supabase Admin API from a server-only environment.
          </p>
          <button
            className="mt-5 cursor-not-allowed rounded-md border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-400"
            disabled
            type="button"
          >
            Delete account
          </button>
        </section>
      </div>
    </AppShell>
  );
}
