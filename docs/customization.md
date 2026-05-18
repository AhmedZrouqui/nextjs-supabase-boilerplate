# Customization

This boilerplate is meant to stay minimal. Add product-specific features without turning the core template into a finished SaaS product.

## Add A New Protected Feature

1. Create a route under `app/(app)/feature-name`.
2. Call `requireUser()` in the Server Component.
3. If the feature is paid, call `requireActiveSubscription()`.
4. Add database tables through a new migration.
5. Add RLS before reading or writing data.
6. Add small components under `components/feature-name` when reused.
7. Document the feature in `docs`.

## Add A New Table

1. Create a migration in `supabase/migrations`.
2. Include ownership columns such as `user_id` for user-owned records.
3. Enable RLS.
4. Add select, insert, update, and delete policies intentionally.
5. Update `lib/supabase/database.types.ts`.
6. Update `docs/database.md`.

## Add A New Form

1. Add a Zod schema in `lib/validation`.
2. Create a focused client form component.
3. Use React Hook Form with `zodResolver`.
4. Call a Server Action with validated `FormData`.
5. Repeat critical validation and auth checks in the Server Action.

For file uploads, keep the product limit lower than the configured Server Action body limit. The avatar form uses a 2MB product limit and a `3mb` Server Action body limit so users see the app's validation message instead of a framework body-size error.

## Keep Out Of Core

These are better as optional branches or generated add-ons:

- Organizations and invites
- Admin dashboards
- API key management
- Usage metering
- Audit logs
- Product-specific CRUD modules

## Update Docs

When adding a meaningful subsystem, update:

- `README.md`
- `docs/index.md`
- `docs/architecture.md`
- Related subsystem guide
- `AGENTS.md` if coding-agent behavior changes
