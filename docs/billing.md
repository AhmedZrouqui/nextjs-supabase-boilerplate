# Billing

Stripe Billing is implemented with hosted Checkout and Customer Portal.

## Routes

- `POST /api/stripe/checkout`: creates a subscription Checkout Session.
- `POST /api/stripe/checkout/one-time`: creates a one-time payment Checkout Session.
- `POST /api/stripe/portal`: creates a Customer Portal Session.
- `POST /api/stripe/webhook`: verifies Stripe signatures and syncs subscription and payment state.
- `/upgrade`: protected upgrade page for accounts without an active subscription.

Checkout redirects back to `/settings/billing?checkout=success`. The billing page reads the local subscription row first, then reconciles from Stripe when a Stripe customer exists but the local subscription is missing or inactive. This protects the user experience when a webhook is delayed or was not running in local development.

## Billing Guards

Use `lib/billing/subscription.ts` to protect premium server routes.

```ts
import { requireActiveSubscription } from "@/lib/billing/subscription";

export default async function PremiumPage() {
  const { subscription } = await requireActiveSubscription();

  return <div>Premium subscription: {subscription.status}</div>;
}
```

`requireActiveSubscription()` redirects unauthenticated users to `/sign-in` and redirects unpaid users to `/upgrade`.

Active statuses are:

- `active`
- `trialing`

Use `isActiveSubscription(subscription)` when a page needs conditional UI instead of a hard redirect.

`getBillingStateForUser()` and `getCurrentSubscription()` also reconcile from Stripe when a billing customer exists. The webhook should still be configured because it keeps subscription status current after renewals, cancellations, failed payments, and portal changes.

The billing page shows:

- a current-plan badge in the sidebar
- a warning banner when Stripe reports `past_due`, `unpaid`, `incomplete`, or `canceled`
- `Upgrade to Pro` only when the subscription is not active
- `Manage billing` when a Stripe customer exists

## Entitlements

Use `lib/billing/entitlements.ts` for plan-aware checks instead of only checking subscription activity.

```ts
import {
  canUseFeature,
  getPlanLabel,
  getPlanLimits,
} from "@/lib/billing/entitlements";

const label = getPlanLabel(subscription);
const limits = getPlanLimits(subscription);
const canExportAi = canUseFeature(subscription, "ai_exports");
```

Current defaults:

- Free: 3 projects, 1 team member, no AI exports
- Pro: 25 projects, 5 team members, AI exports enabled

Use these as starter defaults. Replace them when the product's actual limits are known.

## Required Environment

- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_ID`
- `STRIPE_ONE_TIME_PRICE_ID`
- `STRIPE_WEBHOOK_SECRET`
- `SUPABASE_SERVICE_ROLE_KEY`

Keep `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `SUPABASE_SERVICE_ROLE_KEY` server-only.

## Webhook Events

Configure Stripe to send these events:

- `checkout.session.completed`
- `payment_intent.succeeded`
- `payment_intent.payment_failed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`

The webhook stores subscription status in `public.subscriptions` and one-time payment status in `public.payments`. Billing reads still go through RLS for authenticated users. Server-only Stripe reconciliation writes use `SUPABASE_SERVICE_ROLE_KEY` through `lib/supabase/admin.ts`.

`public.stripe_events` stores webhook event ids, types, processed timestamps, and payloads so duplicate processing is easier to diagnose.

## One-Time Payments

Use `POST /api/stripe/checkout/one-time` for a one-time Checkout Session. The route uses `STRIPE_ONE_TIME_PRICE_ID`, creates or reuses the Stripe customer, and stores `user_id` in Checkout and PaymentIntent metadata. The webhook upserts payment rows for successful and failed payment intents.

Use this for credits, setup fees, downloadable products, or other non-subscription purchases. Replace the placeholder price id with the real product price before using it in production.

## Chargeback Reduction

- Use clear product and plan names in Stripe.
- Put cancellation and refund terms on `/terms`.
- Send receipts and onboarding emails from a verified domain.
- Keep `Manage billing` easy to find.
- Use Customer Portal for cancellation and payment method updates.
- Add a monitored support email to transactional email templates.
- Avoid confusing descriptor text in Stripe account settings.
- Test failed payment and cancellation flows before launch.

If the Customer Portal shows a subscription but the app shows `none`, check:

- The Stripe CLI or production webhook endpoint is forwarding to `/api/stripe/webhook`.
- `STRIPE_WEBHOOK_SECRET` matches the exact endpoint or CLI listener.
- `SUPABASE_SERVICE_ROLE_KEY` is set in the server environment.
- The webhook logs do not show signature, environment, or database errors.

## Local Testing

Use the Stripe CLI to forward events:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the printed `whsec_...` value to `STRIPE_WEBHOOK_SECRET`.
