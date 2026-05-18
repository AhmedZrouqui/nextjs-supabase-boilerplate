export const marketingNavItems = [
  { href: "/features", label: "Features" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const featureCards = [
  {
    title: "Authentication that already behaves correctly",
    body: "Email/password, Google and GitHub OAuth, protected App Router pages, private API helpers, onboarding redirects, and Supabase server-side sessions.",
  },
  {
    title: "Billing without the first-week drag",
    body: "Stripe subscription Checkout, one-time Checkout, Customer Portal, verified webhooks, event logging, billing guards, and Free/Pro entitlements.",
  },
  {
    title: "Production account lifecycle",
    body: "Profile settings, avatar upload, password updates, session revocation, safe account export, delete-account checks, and audit logs.",
  },
  {
    title: "Email and deliverability prepared",
    body: "Resend transactional email, inbound webhook forwarding, verified webhook events, and DNS guidance for SPF, DKIM, and DMARC.",
  },
  {
    title: "SEO and content foundation",
    body: "Blog routes, metadata, canonical URLs, OpenGraph/Twitter images, sitemap, robots, and JSON-LD structured data.",
  },
  {
    title: "Agent-ready project structure",
    body: "AGENTS.md, llms.txt, Cursor rules, VS Code config, GitHub templates, docs, and launch checklist keep AI-generated work aligned.",
  },
];

export const serviceCards = [
  {
    title: "SaaS starter setup",
    body: "Use the boilerplate to start a new micro SaaS with auth, billing, email, storage, SEO, and deployment docs already organized.",
    deliverables: ["Supabase project setup", "Stripe test mode flow", "Resend sender config"],
  },
  {
    title: "AI-assisted feature buildout",
    body: "Add your first product-specific feature while following the repo's auth, RLS, validation, and testing conventions.",
    deliverables: ["Feature route", "Database migration", "RLS policies"],
  },
  {
    title: "Launch readiness pass",
    body: "Review the operational details that usually break near launch: redirects, webhooks, DNS, legal pages, SEO, and smoke tests.",
    deliverables: ["Launch checklist", "Webhook verification", "SEO verification"],
  },
];

export const companyValues = [
  {
    title: "Practical over clever",
    body: "The starter keeps boring SaaS infrastructure explicit so future generated apps are easier to inspect and change.",
  },
  {
    title: "Security by default",
    body: "Auth checks, RLS policies, webhook verification, and server-only secrets are treated as project conventions, not optional extras.",
  },
  {
    title: "Built for AI collaboration",
    body: "The repo gives coding agents clear rules, folder boundaries, and setup docs so they can generate product code with less drift.",
  },
];

export const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    description: "Start with the open SaaS foundation and customize it locally.",
    cta: "Start free",
    href: "/sign-up",
    features: [
      "Auth and onboarding",
      "Dashboard and settings shell",
      "SEO-ready marketing pages",
      "Docs and agent rules",
    ],
  },
  {
    name: "Pro",
    price: "Stripe-ready",
    description: "Use the included Stripe flow as the paid plan pattern.",
    cta: "Upgrade to Pro",
    href: "/api/stripe/checkout",
    features: [
      "Subscription Checkout",
      "Customer Portal",
      "Webhook sync",
      "Plan entitlements",
    ],
  },
];
