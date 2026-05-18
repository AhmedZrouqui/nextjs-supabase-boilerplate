# Audit Logs

The boilerplate includes a small append-only audit log pattern for security and debugging.

## Table

`supabase/migrations/0004_audit_logs.sql` creates:

```txt
audit_logs
  id uuid primary key
  user_id uuid references auth.users(id) on delete set null
  action text
  entity_type text
  entity_id text
  metadata jsonb
  created_at timestamptz
```

## RLS

Audit logs have Row Level Security enabled.

- Users can select logs where `audit_logs.user_id = auth.uid()`.
- Users can insert logs only for their own `user_id`.
- No update or delete policies are created.

This keeps the pattern append-only for regular authenticated users. Server-only service-role code can still write operational logs when needed.

## Helper

Use `logEvent()` from `lib/audit/log-event.ts`:

```ts
await logEvent({
  action: "project.created",
  client: supabase,
  entityId: project.id,
  entityType: "project",
  metadata: {
    source: "dashboard",
  },
  userId: user.id,
});
```

The helper returns `{ ok, error }` and logs failures to the server console. It does not throw by default because audit logging should not usually break the main product action.

## Current Events

The starter logs:

- `profile.updated`
- `password.updated`
- `sessions.signed_out_others`
- `sessions.signed_out_all`
- `account.exported`
- `account.deleted`

## Conventions

- Use lowercase dot-separated actions, such as `project.created`.
- Keep `entity_type` stable, such as `project`, `user`, or `subscription`.
- Store only useful metadata.
- Do not put secrets, raw passwords, tokens, full webhook payloads, or sensitive PII in `metadata`.
- Add indexes only for query patterns the app actually uses.
