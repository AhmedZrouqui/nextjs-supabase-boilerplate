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

`public.billing_customers` maps Supabase users to Stripe customers. `public.subscriptions` stores synced subscription status from Stripe webhooks and server-side Stripe reconciliation.

Authenticated users can read only their own billing rows. Webhook and reconciliation writes use a server-only Supabase service-role client in `lib/supabase/admin.ts`.

## Storage

`supabase/migrations/0003_avatars_storage.sql` creates the public `avatars` storage bucket. Users can upload, update, and delete files only inside their own user-id folder. Avatar files are publicly readable so profile images can render without signed URLs.

The bucket is configured for JPG, PNG, and WebP files up to 2MB. The app also validates this in `lib/validation/profile.ts` and `lib/auth/actions.ts`.

Apply migrations in order through the Supabase CLI or SQL editor before running the app against a new project.
