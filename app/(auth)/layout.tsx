import type { ReactNode } from "react";

import { getUserAndProfile, redirectByOnboarding } from "@/lib/auth/redirects";

export default async function AuthLayout({ children }: { children: ReactNode }) {
  const { user, profile } = await getUserAndProfile();

  if (user) {
    redirectByOnboarding(profile);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12">
      {children}
    </main>
  );
}
