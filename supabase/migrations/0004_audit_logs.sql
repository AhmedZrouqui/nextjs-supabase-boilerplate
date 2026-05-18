create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists audit_logs_user_id_idx on public.audit_logs(user_id);
create index if not exists audit_logs_action_idx on public.audit_logs(action);
create index if not exists audit_logs_created_at_idx on public.audit_logs(created_at desc);

alter table public.audit_logs enable row level security;

-- Users can read audit logs attached to their own account.
drop policy if exists "Audit logs are selectable by owner" on public.audit_logs;
create policy "Audit logs are selectable by owner"
on public.audit_logs
for select
to authenticated
using (auth.uid() = user_id);

-- Authenticated app code can insert audit logs only for the current user.
drop policy if exists "Audit logs are insertable by owner" on public.audit_logs;
create policy "Audit logs are insertable by owner"
on public.audit_logs
for insert
to authenticated
with check (auth.uid() = user_id);

-- No update or delete policies are created. Audit logs are append-only for users.
