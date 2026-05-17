# Nextjs - Stripe - Supabase Boilerplate

Production-minded SaaS starter for AI-ready project generation. It uses Next.js App Router, TypeScript, Tailwind CSS, Supabase Auth, and Supabase Postgres with RLS.

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`
3. Fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Apply `supabase/migrations/0001_profiles.sql`
5. Run locally: `npm run dev`

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon key.
- `STRIPE_SECRET_KEY`: Optional placeholder for future billing.
- `RESEND_API_KEY`: Optional placeholder for future transactional email.

## Supabase Setup

Create a Supabase project, enable email/password auth, and apply the migration. The migration creates `public.profiles`, links it to `auth.users`, enables RLS, and adds owner-only policies.

If email confirmation is enabled, new users must confirm before signing in. If disabled, sign-up redirects directly into onboarding.

## Running Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Migrations

Apply SQL files in `supabase/migrations` in order. With the Supabase CLI, link your project and run migrations. Without the CLI, paste `supabase/migrations/0001_profiles.sql` into the Supabase SQL editor.

## Deployment

Set the same environment variables on your host. Do not expose service-role keys to the app. Run database migrations before deploying code that depends on them.

## Customization

Use this as the golden path template for generated SaaS apps. Add product features under `app/(app)`, keep data access behind Supabase RLS, and only add integrations like Stripe or Resend when the generated product needs them.
