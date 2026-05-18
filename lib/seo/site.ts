import { publicEnv } from "@/lib/env/public";

export const siteConfig = {
  description:
    "A production-minded Next.js, Stripe, and Supabase SaaS starter for AI-assisted builders.",
  name: "Nextjs - Stripe - Supabase",
  url: publicEnv.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
