# Environment Variables

Copy `.env.example` to `.env.local` and fill values for your environment.

## Required For Supabase

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon key.

These are public browser-safe Supabase values. Do not put service-role keys in public variables.

## Required For Stripe Billing

- `STRIPE_SECRET_KEY`: Server-only Stripe secret key.
- `STRIPE_PRICE_ID`: Recurring Stripe Price ID used by Checkout.
- `STRIPE_WEBHOOK_SECRET`: Webhook endpoint signing secret.
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only Supabase service-role key used by Stripe sync and account deletion.

Keep these server-only.

## Required For Resend Email

- `RESEND_API_KEY`: Server-only Resend API key.
- `RESEND_FROM_EMAIL`: Verified sender, for example `Acme <onboarding@acme.com>`.

Email sends are skipped when Resend values are missing so local onboarding remains usable.

## Validation

Required public Supabase variables are validated in `lib/env/public.ts`. Server-only variables are read from `lib/env/server.ts` and checked lazily by the integrations that need them.
