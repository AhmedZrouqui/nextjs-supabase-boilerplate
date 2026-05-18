import { redirect } from "next/navigation";

import { OnboardingForm } from "@/components/onboarding/onboarding-form";
import { completeOnboardingAction } from "@/lib/auth/actions";
import { requireUser } from "@/lib/auth/redirects";

type OnboardingPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function OnboardingPage({
  searchParams,
}: OnboardingPageProps) {
  const { profile } = await requireUser();
  const params = await searchParams;

  if (profile?.onboarding_completed) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12">
      <div className="w-full max-w-sm">
        <p className="text-sm font-medium text-zinc-500">
          Nextjs - Stripe - Supabase
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-zinc-950">
          Finish onboarding
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Add the name shown inside your workspace.
        </p>

        {params.error ? (
          <p className="mt-6 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {params.error}
          </p>
        ) : null}

        <OnboardingForm
          action={completeOnboardingAction}
          defaultFullName={profile?.full_name}
        />
      </div>
    </main>
  );
}
