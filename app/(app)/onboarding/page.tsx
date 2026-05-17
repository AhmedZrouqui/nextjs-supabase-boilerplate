import { redirect } from "next/navigation";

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

        <form action={completeOnboardingAction} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-zinc-800" htmlFor="full_name">
              Full name
            </label>
            <input
              className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
              defaultValue={profile?.full_name ?? ""}
              id="full_name"
              name="full_name"
              type="text"
              autoComplete="name"
              required
            />
          </div>

          <button
            className="h-10 w-full rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800"
            type="submit"
          >
            Continue
          </button>
        </form>
      </div>
    </main>
  );
}
