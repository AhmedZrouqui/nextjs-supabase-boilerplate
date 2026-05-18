import Link from "next/link";

import { marketingNavItems } from "@/lib/marketing/content";

export function MarketingHeader({
  appHref,
  isSignedIn = false,
}: {
  appHref?: string;
  isSignedIn?: boolean;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link className="text-sm font-semibold sm:text-base" href="/">
          Nextjs - Stripe - Supabase
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {marketingNavItems.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          className="rounded-md bg-zinc-950 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          href={isSignedIn ? appHref ?? "/dashboard" : "/sign-up"}
        >
          {isSignedIn ? "Open app" : "Start free"}
        </Link>
      </div>
    </header>
  );
}
