import Link from "next/link";
import type { ReactNode } from "react";

import { signOutAction } from "@/lib/auth/actions";

type AppShellProps = {
  children: ReactNode;
  email: string;
  name?: string | null;
};

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/settings/billing", label: "Billing" },
];

export function AppShell({ children, email, name }: AppShellProps) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <aside className="fixed inset-y-0 hidden w-64 border-r border-zinc-200 bg-white px-5 py-6 md:block">
        <Link className="text-lg font-semibold" href="/dashboard">
          Nextjs - Stripe - Supabase
        </Link>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => (
            <Link
              className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="md:pl-64">
        <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/95 px-4 py-4 backdrop-blur md:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-zinc-950">{name || email}</p>
              <p className="text-xs text-zinc-500">{email}</p>
            </div>
            <form action={signOutAction}>
              <button
                className="rounded-md border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
                type="submit"
              >
                Sign out
              </button>
            </form>
          </div>
        </header>
        <main className="px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
