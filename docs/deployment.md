# Deployment Checklist

Use this checklist before shipping the boilerplate or a generated app.

## Environment

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_ID`
- `STRIPE_ONE_TIME_PRICE_ID` if one-time payments are enabled
- `STRIPE_WEBHOOK_SECRET`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `RESEND_WEBHOOK_SECRET` if inbound email is enabled
- `RESEND_FORWARD_TO_EMAIL` if inbound email is enabled
- `CONTACT_TO_EMAIL`
- `NEXT_PUBLIC_SITE_URL`

Keep service-role, Stripe, webhook, and email keys server-only.

## Supabase

- Apply all migrations in `supabase/migrations`.
- Confirm RLS is enabled on application tables.
- Confirm `audit_logs` has no authenticated update or delete policies.
- Confirm `stripe_events` exists if webhook debugging and duplicate detection are needed.
- Confirm `payments` exists if one-time payment Checkout is enabled.
- Confirm `email_events` exists if Resend inbound forwarding is enabled.
- Confirm Auth email/password settings.
- Confirm Google and GitHub OAuth providers and `/auth/callback` redirect URLs if enabled.
- Confirm the `avatars` storage bucket exists and accepts JPG, PNG, and WebP files up to 2MB.
- Add production site URL to Supabase Auth URL settings.
- Add redirect URLs for production and preview deployments.
- Confirm service-role key is never exposed to browser code.

## Stripe

- Create production product and recurring price.
- Set `STRIPE_PRICE_ID` to the production recurring price.
- Create production webhook endpoint:
  - `checkout.session.completed`
  - `payment_intent.succeeded`
  - `payment_intent.payment_failed`
  - `customer.subscription.created`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
- Set `STRIPE_WEBHOOK_SECRET` from the production endpoint.
- Test checkout and Customer Portal in test mode before switching live mode.

## Email

- Verify a sending subdomain in Resend.
- Add SPF, DKIM, and DMARC records.
- Configure `RESEND_FROM_EMAIL`.
- Create a Resend webhook for `/api/resend/webhook` when using inbound email.
- Configure `RESEND_WEBHOOK_SECRET` and `RESEND_FORWARD_TO_EMAIL`.
- Configure `CONTACT_TO_EMAIL` and test `/contact`.

## SEO

- Set `NEXT_PUBLIC_SITE_URL` to the production domain.
- Replace placeholder posts in `lib/blog/posts.ts`.
- Confirm `/features`, `/services`, `/pricing`, `/about`, `/contact`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, and `/twitter-image`.
- Submit the sitemap to Google Search Console.

## Next.js Host

- Configure all environment variables.
- Run `npm run build`.
- Confirm `/dashboard`, `/settings/profile`, and `/settings/billing` require auth.
- Confirm `/settings/sessions` requires auth and onboarding.
- Confirm `/api/stripe/webhook` is reachable by Stripe.
- Confirm `/api/resend/webhook` is reachable by Resend if inbound email is enabled.
- Confirm logs are available for failed Server Actions and webhooks.

## Security

- Rotate leaked keys immediately.
- Use restricted Stripe keys for agents and MCP where possible.
- Keep human approval enabled for MCP tools that mutate Stripe resources.
- Verify webhook signatures before processing events.
- Treat Server Actions as public endpoints and re-check auth.

## Smoke Test

1. Sign up.
2. Complete onboarding.
3. Update profile settings, including a valid avatar upload.
4. Export account data.
5. Confirm an audit log is written for account export or profile update.
6. Revoke other sessions from `/settings/sessions`.
7. Start Stripe Checkout.
8. Confirm webhook creates or updates a subscription row.
9. Open Customer Portal.
10. Sign out and verify protected routes redirect.
