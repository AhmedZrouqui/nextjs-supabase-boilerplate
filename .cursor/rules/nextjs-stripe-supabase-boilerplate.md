# Specd Boilerplate Rules

- Always respect the existing architecture and folder conventions.
- Do not bypass Supabase RLS.
- Use Server Actions and Route Handlers intentionally.
- Keep components small and focused.
- Avoid unnecessary dependencies.
- Ask before changing the auth or database architecture.
- Prefer server-side auth checks with `supabase.auth.getUser()`.
- Keep Stripe and Resend as placeholders until explicitly implemented.
