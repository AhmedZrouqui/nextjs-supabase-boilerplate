# Account Lifecycle

The boilerplate includes the account lifecycle flows most SaaS apps need early.

## Routes

- `/settings/profile`: profile, password, account export, and account deletion.
- `/settings/sessions`: current session details and session revocation.
- `GET /api/account/export`: authenticated JSON account data export.

## Account Export

The export route uses the Supabase server client and the current authenticated user. It returns a JSON download with:

- account email, creation date, and last sign-in date
- safe profile fields: email, full name, avatar URL, onboarding state, timestamps
- safe billing fields: subscription status, period dates, and cancellation state

The export intentionally excludes internal IDs, raw auth metadata, identities, Stripe customer IDs, Stripe subscription IDs, Stripe price IDs, audit logs, and webhook payloads. The route relies on RLS for application tables and does not use the service-role key.

## Re-authentication

Destructive account actions require the current password:

- password updates
- signing out other devices
- signing out everywhere
- deleting the account

The server action verifies the password with Supabase Auth before mutating state. Client-side Zod validation is only for fast feedback; the server action is still the security boundary.

## Session Management

`/settings/sessions` shows the current Supabase session and lets the user:

- sign out other devices with `scope: "others"`
- sign out everywhere with `scope: "global"`

Supabase does not expose a full device inventory through the standard user session API, so the page presents current-session details and revocation actions rather than pretending to list every device.

## Account Deletion

Account deletion:

1. Requires the current password.
2. Requires typing `DELETE`.
3. Blocks deletion while an active Stripe subscription exists.
4. Removes avatar files from the `avatars` bucket.
5. Deletes the Supabase Auth user with the Admin API.
6. Relies on database `on delete cascade` constraints for local user-owned rows.

`SUPABASE_SERVICE_ROLE_KEY` is required for the final Auth deletion step. Keep that key server-only.

## Product Customization

Before production, decide how account deletion should interact with:

- active subscriptions
- retention requirements
- audit logs
- product-specific tables
- support workflows
- legal export/deletion obligations
