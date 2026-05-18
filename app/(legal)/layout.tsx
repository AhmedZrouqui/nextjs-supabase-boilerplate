import type { ReactNode } from "react";
import Link from "next/link";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <header className="border-b border-zinc-200">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-5 sm:px-6">
          <Link className="text-sm font-semibold" href="/">
            Nextjs - Stripe - Supabase
          </Link>
          <Link
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950"
            href="/"
          >
            Home
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">{children}</div>
    </main>
  );
}
