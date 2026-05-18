import Link from "next/link";
import type { ReactNode } from "react";

import { SubmitButton } from "@/components/forms/submit-button";
import { signOutAction } from "@/lib/auth/actions";

type AppShellProps = {
  children: ReactNode;
  email: string;
  name?: string | null;
  avatarUrl?: string | null;
  planLabel?: string | null;
};

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/settings/profile", label: "Profile" },
  { href: "/settings/sessions", label: "Sessions" },
  { href: "/settings/billing", label: "Billing" },
];

function getInitials(name: string | null | undefined, email: string) {
  const source = name || email;
  const parts = source
    .split(/[ @._-]+/)
    .filter(Boolean)
    .slice(0, 2);

  return parts.map((part) => part[0]?.toUpperCase()).join("") || "U";
}

function UserBadge({
  avatarUrl,
  email,
  name,
}: Pick<AppShellProps, "avatarUrl" | "email" | "name">) {
  const initials = getInitials(name, email);

  return (
    <div className="flex min-w-0 items-center gap-3">
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          className="h-10 w-10 rounded-full border border-zinc-200 object-cover"
          src={avatarUrl}
        />
      ) : (
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-zinc-950 text-sm font-semibold text-white">
          {initials}
        </div>
      )}
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-zinc-950">{name || email}</p>
        <p className="truncate text-xs text-zinc-500">{email}</p>
      </div>
    </div>
  );
}

export function AppShell({
  avatarUrl,
  children,
  email,
  name,
  planLabel,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <aside className="fixed inset-y-0 hidden w-64 flex-col border-r border-zinc-200 bg-white px-5 py-6 md:flex">
        <div>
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
        </div>
        <div className="mt-auto border-t border-zinc-200 pt-5">
          {planLabel ? (
            <div className="mb-4">
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                Current plan
              </p>
              <p className="mt-1 inline-flex rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-semibold text-zinc-700">
                {planLabel}
              </p>
            </div>
          ) : null}
          <UserBadge
            avatarUrl={avatarUrl}
            email={email}
            name={name}
          />
        </div>
      </aside>

      <div className="md:pl-64">
        <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/95 px-4 py-4 backdrop-blur md:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="md:hidden">
              <UserBadge
                avatarUrl={avatarUrl}
                email={email}
                name={name}
              />
            </div>
            <form action={signOutAction}>
              <SubmitButton
                className="rounded-md border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
                pendingText="Signing out..."
              >
                Sign out
              </SubmitButton>
            </form>
          </div>
        </header>
        <main className="px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
