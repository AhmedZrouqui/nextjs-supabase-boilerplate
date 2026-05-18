# Supabase Local Development

Use the Supabase CLI when you want local Auth, Postgres, RLS, and webhooks during development.

## Prerequisites

- Docker Desktop running
- Supabase CLI installed
- Node dependencies installed with `npm install`

## First Run

```bash
supabase init
supabase start
```

The CLI prints local values for the API URL, anon key, service role key, database URL, and Studio URL.

Copy the local values into `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<local anon key>
SUPABASE_SERVICE_ROLE_KEY=<local service role key>
```

## Apply Migrations

Run migrations against local Supabase:

```bash
supabase migration up
```

If you are not using the CLI migration runner, open Supabase Studio and run the SQL files in `supabase/migrations` in filename order.

## Reset Local Database

```bash
supabase db reset
```

This recreates the local database and reapplies migrations. Use it when schema changes need a clean local state.

## Auth Settings

For local email/password testing, open Supabase Studio and confirm email auth is enabled. If email confirmation is enabled, use the local Inbucket email UI printed by `supabase start` to open confirmation emails.

## Stripe Webhooks Locally

Run the app:

```bash
npm run dev
```

Forward Stripe events:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the printed `whsec_...` value to `STRIPE_WEBHOOK_SECRET`.

## Useful Commands

```bash
supabase status
supabase stop
supabase db diff
supabase migration new <name>
```
