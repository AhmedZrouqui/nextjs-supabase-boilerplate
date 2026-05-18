# Nextjs - Stripe - Supabase Boilerplate Rules

- Always respect the existing architecture and folder conventions.
- Do not bypass Supabase RLS.
- Use Server Actions and Route Handlers intentionally.
- Keep components small and focused.
- Avoid unnecessary dependencies.
- Ask before changing the auth or database architecture.
- Prefer server-side auth checks with `supabase.auth.getUser()`.
- Keep Resend calls server-only.
- Keep Stripe secret keys and Supabase service-role keys server-only.
- Use Stripe webhooks as the source of truth for subscription status.
- Keep Stripe subscription reconciliation in server-only code.
- Keep upload limits aligned across Zod schemas, Server Actions, Supabase storage migrations, and `next.config.ts`.
- Do not lower the Server Action body limit below the avatar upload limit.
