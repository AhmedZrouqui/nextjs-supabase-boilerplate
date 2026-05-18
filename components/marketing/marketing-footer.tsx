import Link from "next/link";

import { marketingNavItems } from "@/lib/marketing/content";

export function MarketingFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 text-sm text-zinc-500 sm:px-6 md:flex-row md:items-center md:justify-between">
        <p>Nextjs - Stripe - Supabase Boilerplate</p>
        <nav className="flex flex-wrap gap-4">
          {marketingNavItems.map((item) => (
            <Link className="hover:text-zinc-950" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Link className="hover:text-zinc-950" href="/privacy">
            Privacy
          </Link>
          <Link className="hover:text-zinc-950" href="/terms">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
