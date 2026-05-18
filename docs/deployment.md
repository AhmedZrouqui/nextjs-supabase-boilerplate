# Deployment Checklist

Use this checklist before shipping the boilerplate or a generated app.

## Environment

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_ID`
- `STRIPE_WEBHOOK_SECRET`
- `RESEND_API_KEY` if email has been implemented

Keep service-role, Stripe, webhook, and email keys server-only.

## Supabase

- Apply all migrations in `supabase/migrations`.
- Confirm RLS is enabled on application tables.
- Confirm `audit_logs` has no authenticated update or delete policies.
- Confirm `stripe_events` exists if webhook debugging and duplicate detection are needed.
- Confirm Auth email/password settings.
- Confirm the `avatars` storage bucket exists and accepts JPG, PNG, and WebP files up to 2MB.
- Add production site URL to Supabase Auth URL settings.
- Add redirect URLs for production and preview deployments.
- Confirm service-role key is never exposed to browser code.

## Stripe

- Create production product and recurring price.
- Set `STRIPE_PRICE_ID` to the production recurring price.
- Create production webhook endpoint:
  - `checkout.session.completed`
  - `customer.subscription.created`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
- Set `STRIPE_WEBHOOK_SECRET` from the production endpoint.
- Test checkout and Customer Portal in test mode before switching live mode.

## Next.js Host

- Configure all environment variables.
- Run `npm run build`.
- Confirm `/dashboard`, `/settings/profile`, and `/settings/billing` require auth.
- Confirm `/settings/sessions` requires auth and onboarding.
- Confirm `/api/stripe/webhook` is reachable by Stripe.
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
