# Nextjs - Stripe - Supabase Boilerplate

Production-minded SaaS starter for AI-ready project generation. It uses Next.js App Router, TypeScript, Tailwind CSS, Supabase Auth, and Supabase Postgres with RLS.

## Included

- Email/password auth
- Onboarding
- Dashboard
- Profile settings with avatar upload
- Account export, session management, and delete-account flow
- Settings home with profile, sessions, and billing cards
- File upload helpers for public and private buckets
- Audit log table and helper
- Inline alerts and toast notification pattern
- Entitlements helper for Free/Pro limits
- Stripe Checkout, Customer Portal, and webhook sync
- Stripe subscription reconciliation after checkout
- Billing guard helper and upgrade page
- Resend transactional email
- Vitest and Playwright testing setup
- React Hook Form and Zod validation
- Pending submit states for form actions
- Privacy and terms placeholders
- Free/Pro pricing page
- Supabase profile table with RLS
- Supabase local development docs
- Loading, error, and not-found states
- Deployment checklist
- Agent, Cursor, VS Code, and GitHub workflow files
- Stripe MCP config for Cursor, VS Code, and Claude Code

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`
3. Fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Apply `supabase/migrations/0001_profiles.sql`
5. Apply `supabase/migrations/0002_billing.sql`
6. Apply `supabase/migrations/0003_avatars_storage.sql`
7. Apply `supabase/migrations/0004_audit_logs.sql`
8. Apply `supabase/migrations/0005_stripe_events.sql`
9. Run locally: `npm run dev`

## Docs

Start with `docs/index.md`.

- Architecture: `docs/architecture.md`
- Auth: `docs/auth.md`
- Account lifecycle: `docs/account-lifecycle.md`
- Storage: `docs/storage.md`
- Audit logs: `docs/audit-logs.md`
- Notifications: `docs/notifications.md`
- Launch checklist: `docs/launch-checklist.md`
- Environment: `docs/env.md`
- Forms: `docs/forms.md`
- Database: `docs/database.md`
- Billing: `docs/billing.md`
- Email: `docs/email.md`
- Testing: `docs/testing.md`
- Local Supabase: `docs/supabase-local-development.md`
- MCP: `docs/mcp.md`
- Pricing: `docs/pricing.md`
- Legal: `docs/legal.md`
- Deployment: `docs/deployment.md`
- Customization: `docs/customization.md`

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon key.
- `STRIPE_SECRET_KEY`: Server-only Stripe secret key.
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook signing secret.
- `STRIPE_PRICE_ID`: Recurring Stripe Price ID used for Checkout.
- `SUPABASE_SERVICE_ROLE_KEY`: Server-only Supabase key used by Stripe sync and account deletion.
- `RESEND_API_KEY`: Server-only Resend API key.
- `RESEND_FROM_EMAIL`: Verified sender used by Resend.

See `docs/env.md` for details.

## Forms

User-input forms use React Hook Form with Zod schemas from `lib/validation`. Server Actions still repeat critical auth and mutation checks server-side.

See `docs/forms.md` for patterns.

## Account Lifecycle

The starter includes account export, current-session management, sign-out-everywhere actions, and a password-gated delete-account flow. Deletion is blocked while an active Stripe subscription exists.

See `docs/account-lifecycle.md` for behavior and production customization notes.

## Supabase Setup

Create a Supabase project, enable email/password auth, and apply the migrations. The migrations create `public.profiles`, billing tables, the `avatars` storage bucket, RLS policies, and owner-only storage policies.

If email confirmation is enabled, new users must confirm before signing in. If disabled, sign-up redirects directly into onboarding.

For local Supabase CLI development, see `docs/supabase-local-development.md`.

## Profile Avatars

Profile settings support JPG, PNG, and WebP avatar uploads up to 2MB. The Supabase storage migration creates a public `avatars` bucket with owner-only writes. `next.config.ts` keeps the Server Action body limit above the product upload limit so the form can show validation errors before Next.js rejects the request body.

For reusable upload patterns, see `docs/storage.md`.

## Audit Logs

The starter includes an append-only `audit_logs` table and `logEvent()` helper for account lifecycle and security events. See `docs/audit-logs.md`.

## Notifications

The starter includes reusable page alerts, URL-driven toasts, and a redirect helper for Server Action success/error messages. See `docs/notifications.md`.

## Entitlements

The starter includes `canUseFeature()` and plan limit helpers for Free/Pro gating. See `docs/billing.md` and `lib/billing/entitlements.ts`.

## MCP Setup

Stripe MCP is configured for Cursor, VS Code, and Claude Code:

- `.cursor/mcp.json`
- `.vscode/mcp.json`
- `.mcp.json`

Open your editor's MCP settings, enable the `stripe` server, and complete the Stripe OAuth flow. See `docs/mcp.md` for security notes.

## Running Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Migrations

Apply SQL files in `supabase/migrations` in order. With the Supabase CLI, link your project and run migrations. Without the CLI, paste each migration into the Supabase SQL editor in filename order.

## Stripe Setup

1. Create a Stripe product with a recurring price.
2. Set `STRIPE_SECRET_KEY` and `STRIPE_PRICE_ID`.
3. Create a webhook endpoint for `/api/stripe/webhook`.
4. Listen for:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
5. Set `STRIPE_WEBHOOK_SECRET`.
6. Set `SUPABASE_SERVICE_ROLE_KEY` on the server only.

For local webhook testing, use the Stripe CLI to forward events to `http://localhost:3000/api/stripe/webhook`.

The app also reconciles the latest Stripe subscription from the customer record when the billing page or guards run. Webhooks are still required for ongoing updates such as cancellations, renewals, failed payments, and Customer Portal changes.

## Email Setup

1. Verify a sending domain in Resend.
2. Set `RESEND_API_KEY`.
3. Set `RESEND_FROM_EMAIL`, for example `Acme <onboarding@acme.com>`.
4. Complete onboarding to test the welcome email.

See `docs/email.md` for the email helper and template pattern.

## Testing

```bash
npm run test
npm run test:e2e
```

See `docs/testing.md` for testing conventions.

## Legal Pages

The app includes `/privacy` and `/terms` placeholders. Replace them with reviewed policies before production. See `docs/legal.md`.

## Pricing Page

The app includes `/pricing` with Free and Pro plans. Pro posts to the existing Stripe Checkout route. See `docs/pricing.md`.

## Deployment

Set the same environment variables on your host. Do not expose service-role keys to the app. Run database migrations before deploying code that depends on them. Use `docs/deployment.md` as the release checklist.

## Customization

Use this as the golden path template for generated SaaS apps. Add product features under `app/(app)`, keep data access behind Supabase RLS, and keep server-only billing secrets out of browser code.

See `docs/customization.md`.
