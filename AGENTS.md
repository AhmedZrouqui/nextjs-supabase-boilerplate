<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Nextjs - Stripe - Supabase Boilerplate Agent Guide

## Architecture

- Next.js App Router lives in `app/`.
- Auth routes live in `app/(auth)`.
- Authenticated product routes live in `app/(app)`.
- API endpoints live in `app/api`.
- Supabase clients and database types live in `lib/supabase`.
- Auth actions and guards live in `lib/auth`.
- SQL migrations live in `supabase/migrations`.
- Project docs live in `docs`.

## Coding Rules

- Prefer Server Components for data reads.
- Use Server Actions for form mutations when the mutation belongs to a page.
- Use Route Handlers for HTTP integrations, webhooks, or endpoints called outside React forms.
- Keep components small and boring.
- Do not add dependencies unless the feature clearly requires them.
- Keep TODO comments only for intentionally stubbed integrations.

## Auth Rules

- Use `createClient()` from `lib/supabase/server` for server auth checks.
- Use `supabase.auth.getUser()` for authorization decisions.
- Protected pages must call `requireUser()` or equivalent server-side guard.
- Authenticated users should not see `/sign-in` or `/sign-up`.
- Incomplete onboarding redirects to `/onboarding` before app pages.

## Supabase and RLS Rules

- Do not bypass RLS with service-role keys in application code.
- Never expose service-role keys to browser code.
- Every user-owned table must include RLS policies before app code depends on it.
- Profile access is owner-only through `profiles.id = auth.uid()`.

## Adding Features

- Add routes under `app/(app)/feature-name`.
- Add feature components under `components/feature-name` when reused.
- Add shared server logic under `lib/feature-name`.
- Add tables through a new SQL migration.
- Update `docs/architecture.md` or `docs/database.md` when architecture or schema changes.

## What Not To Do

- Do not replace Supabase auth architecture without asking.
- Do not move away from App Router without asking.
- Do not create broad client-side auth guards as the only protection.
- Do not add fake abstractions for tenants, teams, billing, or email before they exist.

## Testing Checklist

- `npm run typecheck`
- `npm run lint`
- `npm run build`
- Sign up with email/password.
- Complete onboarding.
- Verify `/dashboard` and `/settings/billing` require auth.
- Verify RLS blocks access to another user's profile.

## Security Notes

- Treat Server Actions like public endpoints and re-check the authenticated user.
- Keep secrets server-only.
- Use RLS as the database security boundary.
- Validate webhook signatures before processing payments or emails.
