<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Nextjs - Stripe - Supabase Boilerplate Agent Guide

## Architecture

- Next.js App Router lives in `app/`.
- Auth routes live in `app/(auth)`.
- OAuth callback route lives in `app/auth/callback`.
- Authenticated product routes live in `app/(app)`.
- Legal pages live in `app/(legal)`.
- Pricing lives in `app/pricing`.
- Account settings live in `app/(app)/settings/profile`.
- Session management lives in `app/(app)/settings/sessions`.
- API endpoints live in `app/api`.
- Supabase clients and database types live in `lib/supabase`.
- Auth actions and guards live in `lib/auth`.
- Audit logging lives in `lib/audit`.
- Email delivery and templates live in `lib/email`.
- SEO content lives in `lib/blog` and `lib/seo`.
- Billing guards live in `lib/billing`.
- Entitlements live in `lib/billing/entitlements.ts`.
- Storage helpers live in `lib/storage`.
- Stripe subscription reconciliation lives in `lib/stripe/subscription-sync.ts`.
- Stripe webhook event logging lives in `lib/stripe/webhook-events.ts`.
- Zod form schemas live in `lib/validation`.
- Notification helpers live in `lib/notifications`.
- SQL migrations live in `supabase/migrations`.
- Local Supabase development docs live in `docs/supabase-local-development.md`.
- Deployment checklist lives in `docs/deployment.md`.
- Project docs live in `docs`; start at `docs/index.md`.
- Editor configuration lives in `.cursor` and `.vscode`.
- Stripe MCP configuration lives in `.cursor/mcp.json` and `.vscode/mcp.json`.
- Claude Code Stripe MCP configuration lives in `.mcp.json`.

## Coding Rules

- Prefer Server Components for data reads.
- Use Server Actions for form mutations when the mutation belongs to a page.
- Use Route Handlers for HTTP integrations, webhooks, or endpoints called outside React forms.
- Keep components small and boring.
- Use React Hook Form with Zod for user-input forms.
- Use `SubmitButton` for native Server Action or route-handler forms that need pending states.
- Use reusable notification components instead of hand-writing alert markup.
- Use `notificationUrl()` for Server Action redirects with user-facing messages.
- Use `canUseFeature()` and `getPlanLimits()` for plan-based gating.
- Keep file upload limits documented in the form schema, server action, Supabase storage migration, and `next.config.ts`.
- Do not add dependencies unless the feature clearly requires them.
- Keep TODO comments only for intentionally stubbed integrations.
- Re-authenticate with the current password before destructive account actions.
- Use `logEvent()` for meaningful account, billing, and product lifecycle events.

## Auth Rules

- Use `createClient()` from `lib/supabase/server` for server auth checks.
- Use `supabase.auth.getUser()` for authorization decisions.
- Use `requireApiUser()` for private API Route Handlers.
- Keep OAuth redirects pointed at `/auth/callback`.
- Protected pages must call `requireUser()` or equivalent server-side guard.
- Authenticated users should not see `/sign-in` or `/sign-up`.
- Incomplete onboarding redirects to `/onboarding` before app pages.

## Supabase and RLS Rules

- Do not bypass RLS with service-role keys in application code.
- Never expose service-role keys to browser code.
- Every user-owned table must include RLS policies before app code depends on it.
- Profile access is owner-only through `profiles.id = auth.uid()`.
- Avatar storage writes are owner-only under the authenticated user's folder.
- Audit logs are append-only for authenticated users; do not add user-facing update or delete policies.

## Adding Features

- Add routes under `app/(app)/feature-name`.
- Add feature components under `components/feature-name` when reused.
- Add shared server logic under `lib/feature-name`.
- Add tables through a new SQL migration.
- Update `docs/architecture.md` or `docs/database.md` when architecture or schema changes.
- Add audit events for important mutations.
- Add Stripe event rows for webhook handling and debugging.
- Add page notifications for form outcomes that redirect back to a page.
- Update `docs/index.md` when adding a new guide.
- Add or update loading/error states when new route groups introduce distinct failure modes.
- For upload forms, keep the Server Action body limit higher than the user-facing upload limit so validation errors render in the app.

## What Not To Do

- Do not replace Supabase auth architecture without asking.
- Do not move away from App Router without asking.
- Do not create broad client-side auth guards as the only protection.
- Do not add fake abstractions for tenants, teams, billing, or email before they exist.
- Do not commit Stripe secret keys or restricted API keys into MCP config files.
- Stripe and Resend webhook writes may use `SUPABASE_SERVICE_ROLE_KEY`, but only in server-only route handlers or server-only libraries.
- Stripe reconciliation may use `SUPABASE_SERVICE_ROLE_KEY`, but only in server-only libraries.
- Do not present placeholder legal pages as production legal advice.
- Do not remove the active-subscription guard from account deletion without changing the billing lifecycle docs.

## Testing Checklist

- `npm run typecheck`
- `npm run lint`
- `npm run test`
- `npm run test:e2e`
- `npm run build`
- Sign up with email/password.
- Complete onboarding.
- Verify `/dashboard` and `/settings/billing` require auth.
- Verify unpaid premium routes redirect through `requireActiveSubscription()`.
- Verify `/settings/profile` requires auth and onboarding.
- Verify `/settings/profile` rejects invalid avatar type and files larger than 2MB with an in-app error.
- Verify account export requires auth.
- Verify delete account requires current password, `DELETE` confirmation, and no active subscription.
- Verify `/settings/sessions` can sign out other sessions and sign out everywhere.
- Verify RLS blocks access to another user's profile.
- Verify route loading, error, and not-found states render cleanly.
- Walk through `docs/deployment.md` before release.

## Security Notes

- Treat Server Actions like public endpoints and re-check the authenticated user.
- Keep secrets server-only.
- Use RLS as the database security boundary.
- Validate webhook signatures before processing payments or emails.
- Keep Resend calls server-only and use templates from `lib/email/templates`.
- Keep canonical URLs, sitemap entries, and structured data aligned with `NEXT_PUBLIC_SITE_URL`.
