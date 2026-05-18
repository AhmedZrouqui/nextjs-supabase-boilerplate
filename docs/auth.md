# Auth

Authentication uses Supabase Auth with email/password plus optional Google and GitHub OAuth.

## Routes

- `/sign-up`: creates a Supabase Auth user.
- `/sign-in`: signs in with email/password.
- `/auth/callback`: exchanges Supabase OAuth codes for a server-side session.
- `/onboarding`: collects the profile name and marks onboarding complete.
- `/dashboard`: protected app entry.
- `/settings`: internal settings home.
- `/settings/profile`: profile and password settings.
- `/settings/sessions`: current session details and session revocation.

Authenticated users are redirected away from auth pages. Unauthenticated users are redirected to `/sign-in` for protected routes.

## OAuth Providers

The sign-in and sign-up pages include Google and GitHub buttons. Both use the same server action:

```ts
signInWithOAuthAction(formData)
```

The action calls Supabase `signInWithOAuth()` with a redirect back to:

```txt
https://your-domain.com/auth/callback?next=/dashboard
```

The callback route calls `exchangeCodeForSession()` and redirects to `/dashboard`. If the profile is not onboarded yet, the protected dashboard redirects to `/onboarding`.

Configure providers in the Supabase Dashboard:

1. Enable Google and/or GitHub under Auth Providers.
2. Add the provider client id and secret from Google Cloud or GitHub OAuth Apps.
3. Add your app callback URL to Supabase Auth redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `https://your-domain.com/auth/callback`
4. Add the Supabase project callback URL to the provider settings when required by that provider.

OAuth users still get a row in `public.profiles`. The starter copies `full_name` and `avatar_url` from Supabase user metadata when available.

## Server Auth Checks

Use `requireUser()` from `lib/auth/redirects.ts` in protected Server Components.

```ts
import { requireUser } from "@/lib/auth/redirects";

export default async function Page() {
  const { user, profile } = await requireUser();

  return <div>{user.email}</div>;
}
```

Use `supabase.auth.getUser()` for authorization decisions. Do not rely on client-only auth checks for protected data or mutations.

## Protected API Routes

Use `requireApiUser()` from `lib/auth/api.ts` in private Route Handlers.

```ts
import { requireApiUser } from "@/lib/auth/api";

export async function POST() {
  const { error, user } = await requireApiUser();

  if (error) {
    return error;
  }

  return Response.json({ user_id: user.id });
}
```

Public webhooks are different: they should not require a logged-in user, but they must verify provider signatures before doing work.

## Onboarding

The onboarding flow writes to `public.profiles`:

- `full_name`
- `onboarding_completed = true`

After onboarding, a welcome email is sent when Resend is configured.

## Account Settings

`/settings/profile` supports:

- Updating full name
- Uploading a JPG, PNG, or WebP avatar up to 2MB
- Updating password after verifying the current password
- Exporting account data as JSON
- Deleting the account after password verification and `DELETE` confirmation

`/settings/sessions` supports:

- Reviewing current-session metadata
- Signing out other devices after password verification
- Signing out everywhere after password verification

Account deletion uses the server-only Supabase Admin API and requires `SUPABASE_SERVICE_ROLE_KEY`. The starter blocks deletion while an active Stripe subscription exists. Product apps should still review data retention, audit, billing, and support requirements before production.

## Proxy

`proxy.ts` refreshes Supabase auth cookies using the Next.js 16 Proxy file convention. It is not the only auth layer. Server Components, Server Actions, and Route Handlers must still verify the user.
