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

Apply the migration in `supabase/migrations/0001_profiles.sql` through the Supabase CLI or SQL editor before running the app against a new project.
