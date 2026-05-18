# Launch Checklist

Use this before shipping the boilerplate or a generated SaaS app.

## Environment

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRICE_ID`
- `STRIPE_ONE_TIME_PRICE_ID`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `RESEND_WEBHOOK_SECRET`
- `RESEND_FORWARD_TO_EMAIL`
- `CONTACT_TO_EMAIL`

Keep service-role, Stripe, and email keys server-only.

## Database

- Apply `supabase/migrations/0001_profiles.sql`
- Apply `supabase/migrations/0002_billing.sql`
- Apply `supabase/migrations/0003_avatars_storage.sql`
- Apply `supabase/migrations/0004_audit_logs.sql`
- Apply `supabase/migrations/0005_stripe_events.sql`
- Apply `supabase/migrations/0006_payments_and_email_events.sql`
- Confirm RLS is enabled where expected.
- Confirm storage bucket policies match the upload helpers.

## Stripe

- Create the production product and recurring price.
- Set `STRIPE_PRICE_ID` to the production price ID.
- Create a one-time payment price if the product uses one-time purchases.
- Set `STRIPE_ONE_TIME_PRICE_ID` when using one-time Checkout.
- Create a webhook endpoint for `/api/stripe/webhook`.
- Verify the event list in `docs/billing.md`.
- Set `STRIPE_WEBHOOK_SECRET`.
- Test Checkout and Customer Portal in test mode before going live.

## Email

- Verify a sending domain in Resend.
- Add SPF and DKIM records from Resend.
- Add DMARC for the sending subdomain.
- Set `RESEND_API_KEY`.
- Set `RESEND_FROM_EMAIL`.
- Create a Resend webhook endpoint for `/api/resend/webhook`.
- Set `RESEND_WEBHOOK_SECRET`.
- Set `RESEND_FORWARD_TO_EMAIL`.
- Set `CONTACT_TO_EMAIL`.
- Complete onboarding to confirm email delivery.
- Submit `/contact` to confirm contact delivery.

## SEO

- Set `NEXT_PUBLIC_SITE_URL` to the production domain.
- Replace placeholder blog posts in `lib/blog/posts.ts`.
- Confirm `/sitemap.xml` and `/robots.txt`.
- Submit the sitemap in Google Search Console.
- Check OpenGraph and Twitter previews.
- Validate structured data with Google's Rich Results tools.

## Product

- Review `/privacy` and `/terms`.
- Confirm Google and GitHub OAuth providers are configured if enabled.
- Confirm `/auth/callback` is allowed in Supabase Auth redirect URLs.
- Review `/settings/profile`, `/settings/sessions`, and `/settings/billing`.
- Test profile avatar upload.
- Test account export.
- Test delete account with an inactive subscription.

## URLs

- Confirm production site URL in Supabase Auth settings.
- Confirm redirect URLs for production and preview deployments.
- Confirm `/api/stripe/webhook` is reachable.
- Confirm `/api/resend/webhook` is reachable.

## Monitoring

- Confirm logs are available for Server Actions and Route Handlers.
- Confirm webhook failures are visible in hosting logs.
- Confirm audit logs are being written for important account actions.
- Confirm Stripe event rows are recorded in `public.stripe_events`.
- Confirm Resend event rows are recorded in `public.email_events`.
