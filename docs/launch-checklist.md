# Launch Checklist

Use this before shipping the boilerplate or a generated SaaS app.

## Environment

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRICE_ID`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`

Keep service-role, Stripe, and email keys server-only.

## Database

- Apply `supabase/migrations/0001_profiles.sql`
- Apply `supabase/migrations/0002_billing.sql`
- Apply `supabase/migrations/0003_avatars_storage.sql`
- Apply `supabase/migrations/0004_audit_logs.sql`
- Apply `supabase/migrations/0005_stripe_events.sql`
- Confirm RLS is enabled where expected.
- Confirm storage bucket policies match the upload helpers.

## Stripe

- Create the production product and recurring price.
- Set `STRIPE_PRICE_ID` to the production price ID.
- Create a webhook endpoint for `/api/stripe/webhook`.
- Verify the event list in `docs/billing.md`.
- Set `STRIPE_WEBHOOK_SECRET`.
- Test Checkout and Customer Portal in test mode before going live.

## Email

- Verify a sending domain in Resend.
- Set `RESEND_API_KEY`.
- Set `RESEND_FROM_EMAIL`.
- Complete onboarding to confirm email delivery.

## Product

- Review `/privacy` and `/terms`.
- Review `/settings/profile`, `/settings/sessions`, and `/settings/billing`.
- Test profile avatar upload.
- Test account export.
- Test delete account with an inactive subscription.

## URLs

- Confirm production site URL in Supabase Auth settings.
- Confirm redirect URLs for production and preview deployments.
- Confirm `/api/stripe/webhook` is reachable.

## Monitoring

- Confirm logs are available for Server Actions and Route Handlers.
- Confirm webhook failures are visible in hosting logs.
- Confirm audit logs are being written for important account actions.
- Confirm Stripe event rows are recorded in `public.stripe_events`.
