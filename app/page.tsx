import Link from "next/link";

import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MarketingHeader } from "@/components/marketing/marketing-header";
import { JsonLd } from "@/components/seo/json-ld";
import { getUserAndProfile } from "@/lib/auth/redirects";
import { absoluteUrl, siteConfig } from "@/lib/seo/site";

const githubHref =
  "https://github.com/ahmedzrouqui/nextjs-supabase-boilerplate";

// Tip: replace these with real product metrics once your SaaS has traction.
const proofStats = [
  { label: "Setup time saved with AI agents", value: "4-5h" },
  { label: "Core SaaS flows included", value: "18+" },
  { label: "Production checklist items", value: "30+" },
];

// Tip: keep feature copy outcome-focused. Avoid listing implementation details only.
const featureCards = [
  {
    title: "Auth and onboarding",
    body: "Email/password auth, protected routes, profile records, avatar upload, and onboarding redirects are wired with Supabase SSR.",
  },
  {
    title: "Billing foundation",
    body: "Stripe subscription Checkout, one-time payments, Customer Portal, webhooks, event logging, billing guards, and plan entitlements.",
  },
  {
    title: "Account lifecycle",
    body: "Safe account export, password updates, session actions, audit logs, and delete-account flow with subscription checks.",
  },
  {
    title: "Agent-ready docs",
    body: "AGENTS.md, llms.txt, Cursor rules, VS Code settings, GitHub issue templates, launch docs, and architecture notes.",
  },
  {
    title: "Storage and email",
    body: "Reusable Supabase storage helpers, avatar bucket policies, Resend transactional email, inbound forwarding, and DNS guidance.",
  },
  {
    title: "SEO foundation",
    body: "Blog routes, metadata, canonical URLs, OpenGraph images, sitemap, robots, and structured data are ready to customize.",
  },
];

// Tip: customize this stack list to match the paid template or product you build from the starter.
const stackItems = [
  "Next.js App Router",
  "TypeScript",
  "Tailwind CSS",
  "Supabase Auth",
  "Supabase Postgres",
  "RLS policies",
  "Stripe Billing",
  "Resend email",
  "Inbound email",
  "SEO metadata",
  "Sitemap",
  "Structured data",
  "React Hook Form",
  "Zod validation",
  "Vitest",
  "Playwright",
];

// Tip: this section is for developers evaluating the repo. Keep it accurate as folders evolve.
const architectureTree = `app/
  (auth)/
  (app)/
    dashboard/
    onboarding/
    settings/
      profile/
      sessions/
      billing/
    upgrade/
  (legal)/
  blog/
  api/
    account/export/
    resend/webhook/
    stripe/
      checkout/one-time/
components/
  auth/
  forms/
  layout/
  notifications/
  settings/
lib/
  audit/
  auth/
  blog/
  billing/
  email/
  seo/
  storage/
  stripe/
  supabase/
  validation/
supabase/
  migrations/
docs/
  launch-checklist.md
public/
  llms.txt
AGENTS.md
.cursor/
.vscode/
.github/`;

const buildSteps = [
  {
    title: "Fork or clone",
    body: "Start from a working SaaS baseline instead of asking an agent to discover every convention from scratch.",
  },
  {
    title: "Configure services",
    body: "Add Supabase, Stripe, Resend, webhook secrets, and apply migrations using the included docs.",
  },
  {
    title: "Generate product features",
    body: "Point your AI coding agent at AGENTS.md and the Cursor rules, then build domain-specific features on top.",
  },
];

const agentReadyItems = [
  "AGENTS.md with architecture, auth, RLS, testing, and security rules",
  "llms.txt with a public project map for AI tools and crawlers",
  "Cursor rules for respecting existing patterns and avoiding unsafe database shortcuts",
  "VS Code settings, tasks, and MCP configs for a predictable workspace",
  "GitHub issue templates for feature, bug, and task workflows",
  "Launch checklist covering env vars, migrations, Stripe, email, legal, and smoke tests",
];

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    body: "Start with the core SaaS workspace and customize it for your product.",
    features: ["Core SaaS routes", "Supabase setup", "Dashboard shell"],
    cta: "Start free",
    href: "/sign-up",
  },
  {
    name: "Pro",
    price: "Stripe-ready",
    body: "Upgrade when your product needs paid features, billing, and plan limits.",
    features: ["Checkout route", "Customer Portal", "Plan entitlements"],
    cta: "Upgrade to Pro",
    href: "/pricing",
  },
];

const faqs = [
  {
    question: "Is this a full SaaS product?",
    answer:
      "No. It is a practical starter with the repetitive SaaS plumbing handled, so your product code can stay specific.",
  },
  {
    question: "Can AI agents work safely in this repo?",
    answer:
      "Yes. The repo includes agent instructions, folder conventions, auth rules, RLS guidance, and testing checklists.",
  },
  {
    question: "Does it bypass Supabase RLS?",
    answer:
      "No. User-facing data access relies on RLS. Service-role usage is reserved for server-only admin tasks like account deletion.",
  },
  {
    question: "Do I need to keep every feature?",
    answer:
      "No. The structure is intentionally modular, so you can remove billing, email, or account lifecycle pieces when a project does not need them.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium text-emerald-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-normal text-zinc-950">
        {title}
      </h2>
      {body ? (
        <p className="mt-4 text-base leading-7 text-zinc-600">{body}</p>
      ) : null}
    </div>
  );
}

function ProductPreview() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-3 shadow-2xl shadow-zinc-200">
      <div className="overflow-hidden rounded-md border border-zinc-200">
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-950 px-4 py-3 text-white">
          <div>
            <p className="text-sm font-semibold">SaaS control center</p>
            <p className="text-xs text-zinc-300">Auth, billing, settings</p>
          </div>
          <span className="rounded-md border border-emerald-400/40 bg-emerald-400/10 px-2 py-1 text-xs font-medium text-emerald-200">
            Pro active
          </span>
        </div>

        <div className="grid min-h-[360px] bg-zinc-50 md:grid-cols-[180px_1fr]">
          <aside className="hidden border-r border-zinc-200 bg-white p-4 md:block">
            <div className="h-3 w-24 rounded-full bg-zinc-900" />
            <div className="mt-6 space-y-3">
              {["Dashboard", "Profile", "Sessions", "Billing"].map((item) => (
                <div
                  className="flex items-center gap-2 rounded-md bg-zinc-50 px-3 py-2"
                  key={item}
                >
                  <span className="h-2 w-2 rounded-full bg-zinc-300" />
                  <span className="text-xs font-medium text-zinc-600">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-16 rounded-md border border-zinc-200 p-3">
              <p className="text-[11px] uppercase text-zinc-500">
                Current plan
              </p>
              <p className="mt-1 text-sm font-semibold text-zinc-950">Pro</p>
            </div>
          </aside>

          <div className="p-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["Projects", "25"],
                ["Team seats", "5"],
                ["Status", "Synced"],
              ].map(([label, value]) => (
                <div
                  className="rounded-md border border-zinc-200 bg-white p-4"
                  key={label}
                >
                  <p className="text-xs font-medium text-zinc-500">{label}</p>
                  <p className="mt-2 text-2xl font-semibold text-zinc-950">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-md border border-zinc-200 bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    Billing state
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Stripe webhook sync and portal access
                  </p>
                </div>
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                  Active
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-md bg-zinc-50 p-3">
                  <p className="text-xs text-zinc-500">Customer</p>
                  <p className="mt-1 text-sm font-medium text-zinc-950">
                    Connected
                  </p>
                </div>
                <div className="rounded-md bg-zinc-50 p-3">
                  <p className="text-xs text-zinc-500">Events</p>
                  <p className="mt-1 text-sm font-medium text-zinc-950">
                    Logged
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-md border border-zinc-200 bg-white p-4">
              <p className="text-sm font-semibold text-zinc-950">
                Agent handoff
              </p>
              <div className="mt-4 space-y-2">
                <div className="h-2 rounded-full bg-zinc-200" />
                <div className="h-2 w-5/6 rounded-full bg-zinc-200" />
                <div className="h-2 w-2/3 rounded-full bg-zinc-200" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function Home() {
  const { user, profile } = await getUserAndProfile();
  const appHref = profile?.onboarding_completed ? "/dashboard" : "/onboarding";

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          applicationCategory: "BusinessApplication",
          description: siteConfig.description,
          name: siteConfig.name,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          operatingSystem: "Web",
          url: absoluteUrl("/"),
        }}
      />
      <MarketingHeader appHref={appHref} isSignedIn={Boolean(user)} />

      <section className="border-b border-zinc-200 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_55%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <div>
            <p className="text-sm font-medium text-emerald-700">
              Community SaaS starter for AI-assisted builders
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-normal text-zinc-950 sm:text-6xl">
              Save the first 4-5 hours of SaaS setup.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600">
              A clean Next.js, Stripe, and Supabase foundation with auth,
              billing, settings, email, storage, audit logs, docs, and AI agent
              rules already connected.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800"
                href={githubHref}
                rel="noreferrer"
                target="_blank"
              >
                View source
              </a>
              <Link
                className="inline-flex h-11 items-center justify-center rounded-md border border-zinc-300 px-5 text-sm font-medium text-zinc-800 hover:bg-white"
                href={user ? appHref : "/sign-up"}
              >
                {user ? "Open app" : "Start free"}
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {proofStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-semibold text-zinc-950">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm leading-5 text-zinc-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <ProductPreview />
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <SectionHeading
            body="The starter focuses on the flows almost every micro SaaS needs before the real product work begins."
            eyebrow="What is included"
            title="A practical foundation, not a fake enterprise platform."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featureCards.map((feature) => (
              <article
                className="rounded-lg border border-zinc-200 bg-white p-5"
                key={feature.title}
              >
                <h3 className="text-base font-semibold text-zinc-950">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {feature.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.75fr_1fr]">
          <SectionHeading
            body="Use the included conventions to keep agent-generated code aligned with the project instead of drifting into one-off patterns."
            eyebrow="Golden path"
            title="Designed for fast AI-assisted SaaS generation."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {buildSteps.map((step, index) => (
              <article
                className="rounded-lg border border-zinc-200 bg-white p-5"
                key={step.title}
              >
                <span className="grid h-8 w-8 place-items-center rounded-md bg-zinc-950 text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-base font-semibold text-zinc-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.75fr_1fr]">
          <SectionHeading
            body="The repo stays small enough to understand, but complete enough to launch from."
            eyebrow="Stack"
            title="Modern SaaS pieces wired together."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {stackItems.map((item) => (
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

      <section className="border-b border-zinc-200 bg-zinc-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.75fr_1fr]">
          <div>
            <p className="text-sm font-medium text-emerald-300">
              Folder architecture
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal">
              Clear boundaries for generated product code.
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-300">
              Auth, app routes, API handlers, Supabase clients, billing logic,
              validation, storage, docs, and agent rules have predictable homes.
            </p>
          </div>
          <div className="overflow-hidden rounded-lg border border-white/10 bg-black p-4">
            <pre className="overflow-x-auto text-sm leading-6 text-zinc-100">
              {architectureTree}
            </pre>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.75fr_1fr]">
          <SectionHeading
            body="The repo includes the rules and docs agents need to make scoped, safe changes."
            eyebrow="Agent-ready"
            title="Prepared for Cursor, Claude, Codex, and future agents."
          />
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-5">
            <ul className="space-y-4">
              {agentReadyItems.map((item) => (
                <li className="flex gap-3 text-sm leading-6 text-zinc-700" key={item}>
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <SectionHeading
            body="These are starter placeholders. Replace names, limits, and offers with your actual product model."
            eyebrow="Pricing pattern"
            title="Free and Pro flows are ready to customize."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {pricingPlans.map((plan) => (
              <article
                className="rounded-lg border border-zinc-200 bg-white p-6"
                key={plan.name}
              >
                <h3 className="text-xl font-semibold text-zinc-950">
                  {plan.name}
                </h3>
                <p className="mt-3 text-3xl font-semibold text-zinc-950">
                  {plan.price}
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {plan.body}
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li className="flex gap-3 text-sm text-zinc-700" key={feature}>
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-zinc-950" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800"
                  href={plan.href}
                >
                  {plan.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.75fr_1fr]">
          <SectionHeading
            body="Common questions to answer before someone forks the starter."
            eyebrow="FAQ"
            title="Simple answers for builders."
          />
          <div className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
            {faqs.map((faq) => (
              <article className="p-5" key={faq.question}>
                <h3 className="text-base font-semibold text-zinc-950">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-normal">
              Start from the SaaS plumbing, then build the product.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-300">
              Fork the starter, configure Supabase and Stripe, then let your AI
              agent focus on the features that make your app different.
            </p>
          </div>
          <Link
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-white px-5 text-sm font-medium text-zinc-950 hover:bg-zinc-100"
            href={user ? appHref : "/sign-up"}
          >
            {user ? "Open app" : "Start free"}
          </Link>
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
