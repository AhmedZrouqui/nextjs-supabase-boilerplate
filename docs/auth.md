# Auth

Authentication uses Supabase Auth with email/password.

## Routes

- `/sign-up`: creates a Supabase Auth user.
- `/sign-in`: signs in with email/password.
- `/onboarding`: collects the profile name and marks onboarding complete.
- `/dashboard`: protected app entry.
- `/settings/profile`: profile and password settings.

Authenticated users are redirected away from auth pages. Unauthenticated users are redirected to `/sign-in` for protected routes.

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

Account deletion is intentionally documented as a placeholder. A production implementation should use a server-only Supabase Admin API flow and product-specific data retention policy.

## Proxy

`proxy.ts` refreshes Supabase auth cookies using the Next.js 16 Proxy file convention. It is not the only auth layer. Server Components, Server Actions, and Route Handlers must still verify the user.
