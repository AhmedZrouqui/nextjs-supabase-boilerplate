# Billing

Stripe Billing is implemented with hosted Checkout and Customer Portal.

## Routes

- `POST /api/stripe/checkout`: creates a subscription Checkout Session.
- `POST /api/stripe/portal`: creates a Customer Portal Session.
- `POST /api/stripe/webhook`: verifies Stripe signatures and syncs subscription state.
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
- `STRIPE_WEBHOOK_SECRET`
- `SUPABASE_SERVICE_ROLE_KEY`

Keep `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `SUPABASE_SERVICE_ROLE_KEY` server-only.

## Webhook Events

Configure Stripe to send these events:

- `checkout.session.completed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`

The webhook stores subscription status in `public.subscriptions`. Billing reads still go through RLS for authenticated users. Server-only Stripe reconciliation writes use `SUPABASE_SERVICE_ROLE_KEY` through `lib/supabase/admin.ts`.

`public.stripe_events` stores webhook event ids, types, processed timestamps, and payloads so duplicate processing is easier to diagnose.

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
