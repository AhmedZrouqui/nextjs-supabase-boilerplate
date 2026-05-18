# Architecture

Nextjs - Stripe - Supabase Boilerplate is a minimal SaaS starter built for project generation.

For the full documentation map, see `docs/index.md`.

## Runtime

- Next.js App Router with Server Components by default.
- Supabase Auth and database access through `@supabase/ssr`.
- `proxy.ts` refreshes Supabase auth cookies for Next.js 16.
- Server Actions handle form mutations.
- Route Handlers are reserved for HTTP endpoints like Stripe webhooks, Resend webhooks, checkout, and account export.

## Folders

- `app/(auth)` contains public authentication routes.
- `app/(app)` contains authenticated product routes, onboarding, and settings home/subpages.
- `app/(legal)` contains public legal pages.
- `app/blog` contains the SEO-ready blog index and article pages.
- `app/pricing` contains the public Free/Pro pricing page.
- `app/api` contains route handlers.
- `components` contains small reusable UI.
- `lib/supabase` contains Supabase clients and database types.
- `lib/auth` contains auth actions and redirect helpers.
- `lib/audit` contains the reusable audit event helper.
- `lib/billing` contains subscription reads and billing guards.
- `lib/billing/entitlements.ts` contains plan-based feature and limit helpers.
- `lib/email` contains Resend delivery helpers and templates.
- `lib/blog` contains placeholder SEO blog content.
- `lib/seo` contains site metadata helpers.
- `lib/storage` contains Supabase Storage upload and delete helpers.
- `lib/validation` contains Zod schemas for forms.
- `lib/notifications` contains URL helpers for redirect-driven notifications.
- `lib/forms` contains small form utilities.
- `lib/env` validates environment variables.
- `supabase/migrations` contains database setup.
- `docs` contains setup, billing, MCP, local development, and deployment notes.

## Auth Flow

Authenticated users are redirected away from auth pages. Protected routes call `requireUser()` server-side. Dashboard, settings home, profile settings, sessions, and billing require onboarding to be complete.

OAuth sign-in uses Supabase PKCE flow. The auth buttons call a Server Action, Supabase redirects back to `/auth/callback`, and the callback exchanges the code for a cookie-backed server session before redirecting into the protected app.

## Account Settings

`/settings` is a small internal settings home that links to profile, sessions, and billing. `/settings/profile` lets users update profile metadata, upload an avatar, update their password, export account data, and delete the account while signed in. `/settings/sessions` shows current-session details and password-gated session revocation actions.

Delete-account uses the server-only Supabase Admin API, removes avatar files, and blocks deletion while an active Stripe subscription exists. See `docs/account-lifecycle.md` before changing deletion behavior.

Account lifecycle actions write audit events through `lib/audit/log-event.ts`.

## Route States

The app includes App Router `loading.tsx`, `error.tsx`, and `not-found.tsx` files at the root and route-group levels. Keep these states small and useful; route-specific states should explain the likely operational dependency, such as Supabase Auth, Stripe, or required environment variables.

## Email

Email delivery uses Resend through `lib/email/send-email.ts`. Onboarding sends a welcome email through `lib/email/welcome.ts` when Resend environment variables are configured.

Inbound email uses `POST /api/resend/webhook`, verifies Resend's `svix-*` headers, logs webhook deliveries in `public.email_events`, and forwards `email.received` events to `RESEND_FORWARD_TO_EMAIL`.

## Billing Guards

Premium server routes can call `requireActiveSubscription()` from `lib/billing/subscription.ts`. Unpaid users are redirected to `/upgrade`, where they can start Stripe Checkout.

Stripe webhooks are the normal path for subscription and one-time payment updates. Billing reads also reconcile from Stripe when a customer exists but the local subscription row is missing or inactive, which keeps the UI correct after checkout if local webhook forwarding was not running.

## SEO

Global metadata lives in `app/layout.tsx`. The public marketing surface includes `/blog`, `/blog/[slug]`, `app/sitemap.ts`, `app/robots.ts`, generated OpenGraph/Twitter images, and JSON-LD helpers. Set `NEXT_PUBLIC_SITE_URL` before production so canonical URLs and sitemap entries point at the deployed domain.

## Forms

Forms use React Hook Form and Zod in client components for fast feedback. Server Actions remain the mutation boundary and must keep server-side validation for security.

Native Server Action and route-handler forms use `components/forms/submit-button.tsx` for pending states through `useFormStatus()`. React Hook Form screens use `useTransition()` pending states after client validation succeeds.

The profile avatar upload accepts JPG, PNG, and WebP files up to 2MB. `next.config.ts` sets the Server Action body limit to `3mb` so client and server validation can return the intended form error before Next.js rejects the request body.

Reusable Supabase Storage helpers live in `lib/storage`. See `docs/storage.md` before adding new buckets or signed URL flows.

## Notifications

Page-level alerts live in `components/notifications`. Server Actions should redirect with `message` or `error` for durable page feedback, or `toast` and `toast_type` for transient feedback. See `docs/notifications.md`.

## Entitlements

Feature checks should use `canUseFeature()` and plan limits should use `getPlanLimits()` from `lib/billing/entitlements.ts`. This keeps Free/Pro gating consistent across settings, pricing, and future product features.
