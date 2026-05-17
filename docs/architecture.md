# Architecture

Nextjs - Stripe - Supabase Boilerplate is a minimal SaaS starter built for project generation.

## Runtime

- Next.js App Router with Server Components by default.
- Supabase Auth and database access through `@supabase/ssr`.
- `proxy.ts` refreshes Supabase auth cookies for Next.js 16.
- Server Actions handle form mutations.
- Route Handlers are reserved for HTTP endpoints like Stripe webhooks or checkout.

## Folders

- `app/(auth)` contains public authentication routes.
- `app/(app)` contains authenticated product routes.
- `app/api` contains route handlers.
- `components` contains small reusable UI.
- `lib/supabase` contains Supabase clients and database types.
- `lib/auth` contains auth actions and redirect helpers.
- `lib/env` validates environment variables.
- `supabase/migrations` contains database setup.

## Auth Flow

Authenticated users are redirected away from auth pages. Protected routes call `requireUser()` server-side. Dashboard and billing require onboarding to be complete.
