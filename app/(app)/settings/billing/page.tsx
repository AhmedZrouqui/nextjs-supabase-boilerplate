import { redirect } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { requireUser } from "@/lib/auth/redirects";

export default async function BillingPage() {
  const { user, profile } = await requireUser();

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  return (
    <AppShell email={user.email ?? ""} name={profile.full_name}>
      <div className="max-w-3xl">
        <h1 className="text-2xl font-semibold text-zinc-950">Billing</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Connect Stripe when the product has real plans and pricing.
        </p>

        <form action="/api/stripe/checkout" className="mt-8" method="post">
          <button
            className="rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            type="submit"
          >
            Create checkout session
          </button>
        </form>
      </div>
    </AppShell>
  );
}
