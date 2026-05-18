# Database

The starter uses a single application table: `public.profiles`.

## Profiles

`profiles.id` is a one-to-one reference to `auth.users.id`. The row stores user-facing account metadata:

- `email`
- `full_name`
- `avatar_url`
- `onboarding_completed`
- `created_at`
- `updated_at`

## RLS

Row Level Security is enabled. Authenticated users can select, insert, and update only the row where `profiles.id = auth.uid()`.

## Billing

`public.billing_customers` maps Supabase users to Stripe customers. `public.subscriptions` stores synced subscription status from Stripe webhooks and server-side Stripe reconciliation. `public.payments` stores one-time payment records synced from Stripe Checkout and PaymentIntent webhooks.

Authenticated users can read only their own billing rows. Webhook and reconciliation writes use a server-only Supabase service-role client in `lib/supabase/admin.ts`.

`public.payments` stores:

- `user_id`
- `stripe_customer_id`
- `stripe_payment_intent_id`
- `amount_total`
- `currency`
- `status`
- `payment_status`
- `created_at`
- `updated_at`

## Audit Logs

`public.audit_logs` stores append-only security and lifecycle events:

- `user_id`
- `action`
- `entity_type`
- `entity_id`
- `metadata`
- `created_at`

Users can read and insert their own audit logs. No update or delete policies are created for authenticated users.

Use `logEvent()` from `lib/audit/log-event.ts` instead of inserting audit rows ad hoc.

## Stripe Events

`public.stripe_events` stores webhook processing records:

- `id`
- `type`
- `processed_at`
- `payload`

The webhook inserts one row per Stripe event id and marks it processed after the handler finishes. This helps detect duplicate events and gives a debugging trail when billing state disagrees with Stripe.

The webhook uses the server-only Supabase admin client for this table. No authenticated RLS policies are required for the app because it is not a user-facing data surface.

## Email Events

`public.email_events` stores Resend webhook processing records:

- `id`
- `type`
- `processed_at`
- `payload`
- `created_at`

The Resend webhook inserts one row per `svix-id` and marks it processed after forwarding an inbound email. This prevents duplicate forwarding when Resend retries a delivery.

## Storage

`supabase/migrations/0003_avatars_storage.sql` creates the public `avatars` storage bucket. Users can upload, update, and delete files only inside their own user-id folder. Avatar files are publicly readable so profile images can render without signed URLs.

The bucket is configured for JPG, PNG, and WebP files up to 2MB. The app also validates this in `lib/validation/profile.ts` and `lib/storage/upload-file.ts`.

Apply migrations in order through the Supabase CLI or SQL editor before running the app against a new project.
