# Architecture

Nextjs - Stripe - Supabase Boilerplate is a minimal SaaS starter built for project generation.

For the full documentation map, see `docs/index.md`.

## Runtime

- Next.js App Router with Server Components by default.
- Supabase Auth and database access through `@supabase/ssr`.
- `proxy.ts` refreshes Supabase auth cookies for Next.js 16.
- Server Actions handle form mutations.
- Route Handlers are reserved for HTTP endpoints like Stripe webhooks or checkout.

## Folders

- `app/(auth)` contains public authentication routes.
- `app/(app)` contains authenticated product routes, onboarding, and settings.
- `app/(legal)` contains public legal pages.
- `app/pricing` contains the public Free/Pro pricing page.
- `app/api` contains route handlers.
- `components` contains small reusable UI.
- `lib/supabase` contains Supabase clients and database types.
- `lib/auth` contains auth actions and redirect helpers.
- `lib/billing` contains subscription reads and billing guards.
- `lib/email` contains Resend delivery helpers and templates.
- `lib/validation` contains Zod schemas for forms.
- `lib/forms` contains small form utilities.
- `lib/env` validates environment variables.
- `supabase/migrations` contains database setup.
- `docs` contains setup, billing, MCP, local development, and deployment notes.

## Auth Flow

Authenticated users are redirected away from auth pages. Protected routes call `requireUser()` server-side. Dashboard, profile settings, and billing require onboarding to be complete.

## Account Settings

`/settings/profile` lets users update profile metadata, upload an avatar, and update their password while signed in. Account deletion is documented as a placeholder because production deletion needs a server-only Supabase Admin API flow and product-specific data retention rules.

## Route States

The app includes App Router `loading.tsx`, `error.tsx`, and `not-found.tsx` files at the root and route-group levels. Keep these states small and useful; route-specific states should explain the likely operational dependency, such as Supabase Auth, Stripe, or required environment variables.

## Email

Email delivery uses Resend through `lib/email/send-email.ts`. Onboarding sends a welcome email through `lib/email/welcome.ts` when Resend environment variables are configured.

## Billing Guards

Premium server routes can call `requireActiveSubscription()` from `lib/billing/subscription.ts`. Unpaid users are redirected to `/upgrade`, where they can start Stripe Checkout.

Stripe webhooks are the normal path for subscription updates. Billing reads also reconcile from Stripe when a customer exists but the local subscription row is missing or inactive, which keeps the UI correct after checkout if local webhook forwarding was not running.

## Forms

Forms use React Hook Form and Zod in client components for fast feedback. Server Actions remain the mutation boundary and must keep server-side validation for security.

Native Server Action and route-handler forms use `components/forms/submit-button.tsx` for pending states through `useFormStatus()`. React Hook Form screens use `useTransition()` pending states after client validation succeeds.

The profile avatar upload accepts JPG, PNG, and WebP files up to 2MB. `next.config.ts` sets the Server Action body limit to `3mb` so client and server validation can return the intended form error before Next.js rejects the request body.
