import Link from "next/link";

import { getUserAndProfile } from "@/lib/auth/redirects";

export default async function Home() {
  const { user, profile } = await getUserAndProfile();
  const appHref = profile?.onboarding_completed ? "/dashboard" : "/onboarding";
  const githubHref = "https://github.com/ahmedzrouqui/nextjs-supabase-boilerplate";

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link className="text-sm font-semibold sm:text-base" href="/">
          Nextjs - Stripe - Supabase
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            className="rounded-md px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
            href="/pricing"
          >
            Pricing
          </Link>
          {user ? (
            <Link
              className="rounded-md bg-zinc-950 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800"
              href={appHref}
            >
              Open app
            </Link>
          ) : (
            <a
              className="rounded-md bg-zinc-950 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800"
              href={githubHref}
              rel="noreferrer"
              target="_blank"
            >
              View on GitHub
            </a>
          )}
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_0.9fr] md:py-20">
        <div>
          <p className="text-sm font-medium text-zinc-500">
            SaaS starter for focused product teams
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal text-zinc-950 sm:text-5xl">
            Ship faster with auth, billing, and data already wired.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600">
            A clean Next.js boilerplate with Supabase authentication, secure
            profile data, onboarding, and Stripe Billing integration.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800"
              href={githubHref}
              rel="noreferrer"
              target="_blank"
            >
              View on GitHub
            </a>
            {user ? (
              <Link
                className="inline-flex h-11 items-center justify-center rounded-md border border-zinc-300 px-5 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
                href={appHref}
              >
                Open app
              </Link>
            ) : null}
          </div>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-zinc-950 p-3 shadow-2xl shadow-zinc-200">
          <div className="rounded-md bg-white p-4">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <div>
                <p className="text-sm font-semibold text-zinc-950">Dashboard</p>
                <p className="text-xs text-zinc-500">Production starter</p>
              </div>
              <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                Live
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {["Auth", "Billing", "Database"].map((item) => (
                <div
                  className="rounded-md border border-zinc-200 bg-zinc-50 p-3"
                  key={item}
                >
                  <p className="text-xs font-medium text-zinc-500">{item}</p>
                  <div className="mt-3 h-2 rounded-full bg-zinc-200" />
                  <div className="mt-2 h-2 w-2/3 rounded-full bg-zinc-300" />
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-md border border-zinc-200 p-4">
              <div className="h-3 w-32 rounded-full bg-zinc-900" />
              <div className="mt-4 space-y-2">
                <div className="h-2 rounded-full bg-zinc-200" />
                <div className="h-2 w-5/6 rounded-full bg-zinc-200" />
                <div className="h-2 w-2/3 rounded-full bg-zinc-200" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.75fr_1fr]">
          <div>
            <p className="text-sm font-medium text-zinc-500">Stack</p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-950">
              Built with a focused SaaS toolkit.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Next.js App Router",
              "TypeScript",
              "Supabase Auth",
              "Supabase Postgres",
              "Row Level Security",
              "Tailwind CSS",
              "Server Actions",
              "Account lifecycle",
              "Audit logs",
              "File upload helpers",
              "Notifications",
              "Stripe Billing",
              "Billing guards",
              "Entitlements",
              "Resend email",
              "AGENTS.md rules",
              "Cursor rules",
              "VS Code config",
              "Stripe MCP",
              "Local Supabase docs",
              "Loading/error states",
              "Deployment checklist",
              "Vitest tests",
              "Playwright smoke tests",
              "Legal pages",
              "GitHub templates",
            ].map((item) => (
              <div
                className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm font-medium text-zinc-700"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.75fr_1fr]">
          <div>
            <p className="text-sm font-medium text-zinc-500">
              Folder architecture
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-950">
              Clean folders for generated SaaS apps.
            </h2>
          </div>
          <div className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-950 p-4">
            <pre className="overflow-x-auto text-sm leading-6 text-zinc-100">
{`app/
  (auth)/
    sign-in/
    sign-up/
  (app)/
    dashboard/
    onboarding/
    settings/
      profile/
      sessions/
      billing/
    upgrade/
  (legal)/
    privacy/
    terms/
  api/
    account/
      export/
    stripe/
      checkout/
      portal/
      webhook/
  pricing/
components/
  auth/
  dashboard/
  forms/
  layout/
  notifications/
  onboarding/
  settings/
lib/
  audit/
  auth/
  billing/
    entitlements.ts
  email/
    templates/
  env/
  forms/
  notifications/
  storage/
  stripe/
  supabase/
  validation/
supabase/
  migrations/
  seed.sql
docs/
  launch-checklist.md
.cursor/
  rules/
.vscode/
.github/
  ISSUE_TEMPLATE/
AGENTS.md
.mcp.json`}
            </pre>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.75fr_1fr]">
          <div>
            <p className="text-sm font-medium text-zinc-500">Repo readiness</p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-950">
              Prepared for teams and coding agents.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "AGENTS.md",
                body: "Architecture, auth, RLS, testing, and security rules for AI coding agents.",
              },
              {
                title: "Cursor rules",
                body: "Project-specific guidance for small components, server actions, and database safety.",
              },
              {
                title: "VS Code config",
                body: "Recommended extensions, workspace settings, and tasks for common project commands.",
              },
              {
                title: "Stripe MCP",
                body: "Project-level Cursor and VS Code MCP configs for Stripe's hosted OAuth server.",
              },
              {
                title: "Route states",
                body: "Root and route-group loading, error, and not-found states for App Router UX.",
              },
              {
                title: "Local Supabase",
                body: "CLI workflow docs for local Auth, migrations, database resets, and Stripe webhook testing.",
              },
              {
                title: "Deployment checklist",
                body: "Environment, Supabase, Stripe, security, and smoke-test checks before release.",
              },
              {
                title: "Testing setup",
                body: "Vitest unit tests and Playwright browser smoke tests are ready to extend.",
              },
              {
                title: "Billing guards",
                body: "Use `requireActiveSubscription()` to protect premium server routes.",
              },
              {
                title: "Account lifecycle",
                body: "Export data, manage sessions, and delete accounts with password re-authentication.",
              },
              {
                title: "Audit logs",
                body: "Append-only event table and helper for account, billing, and product lifecycle events.",
              },
              {
                title: "Storage helpers",
                body: "Reusable Supabase upload and delete helpers with MIME, size, public URL, and signed URL patterns.",
              },
              {
                title: "Entitlements",
                body: "Plan-based feature checks and limits for Free and Pro gating.",
              },
              {
                title: "Settings home",
                body: "A simple internal settings hub for profile, sessions, and billing cards.",
              },
              {
                title: "Launch checklist",
                body: "A release checklist covering env, migrations, Stripe, email, and monitoring.",
              },
              {
                title: "Notifications",
                body: "Reusable alerts, URL-driven toasts, and redirect helpers for Server Action outcomes.",
              },
              {
                title: "GitHub templates",
                body: "Clean feature, bug, and task templates for SaaS development workflow.",
              },
            ].map((item) => (
              <article
                className="rounded-lg border border-zinc-200 bg-zinc-50 p-4"
                key={item.title}
              >
                <h3 className="text-sm font-semibold text-zinc-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-3">
          {[
            {
              title: "Secure by default",
              body: "Server-side auth checks and Supabase RLS keep user data scoped to the owner.",
            },
            {
              title: "Ready to customize",
              body: "Small components, clear folders, and no unnecessary abstractions.",
            },
            {
              title: "Billing prepared",
              body: "Stripe Checkout, Customer Portal, and webhook sync are wired for subscriptions.",
            },
          ].map((feature) => (
            <article key={feature.title}>
              <h2 className="text-base font-semibold text-zinc-950">
                {feature.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-950">
            Build on a practical SaaS foundation.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-600">
            Start with the essentials working, then add the product-specific
            features your app actually needs.
          </p>
        </div>
        <a
          className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800"
          href={githubHref}
          rel="noreferrer"
          target="_blank"
        >
          View on GitHub
        </a>
      </section>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Nextjs - Stripe - Supabase Boilerplate</p>
          <nav className="flex gap-4">
            <a className="hover:text-zinc-950" href="/privacy">
              Privacy
            </a>
            <a className="hover:text-zinc-950" href="/terms">
              Terms
            </a>
            <a className="hover:text-zinc-950" href="/pricing">
              Pricing
            </a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
