# Environment Variables

Copy `.env.example` to `.env.local` and fill values for your environment.

## Required For Supabase

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon key.
- `NEXT_PUBLIC_SITE_URL`: Optional public site URL used by SEO metadata, sitemap, robots, and structured data.

These are public browser-safe Supabase values. Do not put service-role keys in public variables.

Google and GitHub OAuth client secrets are configured inside the Supabase Dashboard, not in this Next.js app. Add `/auth/callback` to Supabase Auth redirect URLs for local and production environments.

## Required For Stripe Billing

- `STRIPE_SECRET_KEY`: Server-only Stripe secret key.
- `STRIPE_PRICE_ID`: Recurring Stripe Price ID used by Checkout.
- `STRIPE_ONE_TIME_PRICE_ID`: One-time Stripe Price ID used by `/api/stripe/checkout/one-time`.
- `STRIPE_WEBHOOK_SECRET`: Webhook endpoint signing secret.
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only Supabase service-role key used by Stripe sync and account deletion.

Keep these server-only.

## Required For Resend Email

- `RESEND_API_KEY`: Server-only Resend API key.
- `RESEND_FROM_EMAIL`: Verified sender, for example `Acme <onboarding@acme.com>`.
- `RESEND_WEBHOOK_SECRET`: Signing secret from the Resend webhook endpoint.
- `RESEND_FORWARD_TO_EMAIL`: Address that inbound email is forwarded to.
- `CONTACT_TO_EMAIL`: Address that `/contact` form submissions are sent to.

Email sends are skipped when Resend values are missing so local onboarding remains usable.

## Validation

Required public Supabase variables are validated in `lib/env/public.ts`. Server-only variables are read from `lib/env/server.ts` and checked lazily by the integrations that need them.
