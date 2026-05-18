export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readingTime: string;
  keywords: string[];
  sections: Array<{
    heading: string;
    body: string;
  }>;
};

// Tip: replace these placeholder posts with MDX, CMS records, or database rows
// when your product has a real content workflow.
export const blogPosts: BlogPost[] = [
  {
    slug: "micro-saas-launch-checklist",
    title: "Micro SaaS launch checklist for AI-assisted builders",
    description:
      "A practical checklist for turning an AI-generated SaaS starter into a production-ready product.",
    date: "2026-05-18",
    category: "Launch",
    readingTime: "5 min read",
    keywords: ["micro saas", "launch checklist", "saas boilerplate"],
    sections: [
      {
        heading: "Start with the boring parts",
        body: "Before building product-specific features, confirm auth, onboarding, billing, email, legal pages, deployment variables, and database migrations are working end to end.",
      },
      {
        heading: "Test paid flows early",
        body: "Run Stripe Checkout, Customer Portal, webhook forwarding, failed payment states, and subscription cancellation before inviting users.",
      },
      {
        heading: "Keep agents inside clear boundaries",
        body: "Document architecture, RLS rules, testing expectations, and feature conventions so AI-generated changes stay aligned with the codebase.",
      },
    ],
  },
  {
    slug: "supabase-rls-saas-patterns",
    title: "Supabase RLS patterns every SaaS starter should include",
    description:
      "How to structure owner-scoped tables, storage policies, and server-only admin operations in a Supabase SaaS app.",
    date: "2026-05-18",
    category: "Database",
    readingTime: "6 min read",
    keywords: ["supabase rls", "postgres", "saas database"],
    sections: [
      {
        heading: "Owner-scoped data should be explicit",
        body: "Tables that hold user data should include a stable user id and policies that let authenticated users select or mutate only their own rows.",
      },
      {
        heading: "Storage needs policies too",
        body: "Public buckets still need owner-only write policies. Private buckets should use signed URLs and server-side MIME and size validation.",
      },
      {
        heading: "Service-role keys stay server-only",
        body: "Admin clients are useful for webhooks and account deletion, but they should never be imported into client components or public routes without strict verification.",
      },
    ],
  },
  {
    slug: "stripe-billing-for-small-saas",
    title: "Stripe billing setup for small SaaS products",
    description:
      "A simple Stripe architecture for subscriptions, one-time payments, customer portals, and webhook-backed billing state.",
    date: "2026-05-18",
    category: "Billing",
    readingTime: "7 min read",
    keywords: ["stripe billing", "subscriptions", "checkout"],
    sections: [
      {
        heading: "Use hosted Checkout first",
        body: "Hosted Checkout avoids collecting card data directly and gives early products a reliable payment flow without custom payment UI.",
      },
      {
        heading: "Webhooks are the source of truth",
        body: "Subscription renewals, cancellations, failed payments, and one-time payment status should be synced through verified webhooks.",
      },
      {
        heading: "Reduce disputes with clarity",
        body: "Use clear plan names, transparent renewal language, receipts, support contacts, and a working cancellation path in the Customer Portal.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}
