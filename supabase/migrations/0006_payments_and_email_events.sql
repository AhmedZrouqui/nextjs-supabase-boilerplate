create table if not exists public.payments (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  stripe_customer_id text,
  stripe_payment_intent_id text unique,
  amount_total integer,
  currency text,
  status text,
  payment_status text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists payments_user_id_idx on public.payments(user_id);
create index if not exists payments_stripe_customer_id_idx on public.payments(stripe_customer_id);
create index if not exists payments_stripe_payment_intent_id_idx on public.payments(stripe_payment_intent_id);

alter table public.payments enable row level security;

drop trigger if exists set_payments_updated_at on public.payments;
create trigger set_payments_updated_at
before update on public.payments
for each row
execute function public.set_updated_at();

-- Users can select only their own one-time payment records.
drop policy if exists "Payments are selectable by owner" on public.payments;
create policy "Payments are selectable by owner"
on public.payments
for select
to authenticated
using (auth.uid() = user_id);

create table if not exists public.email_events (
  id text primary key,
  type text not null,
  processed_at timestamptz,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists email_events_type_idx on public.email_events(type);
create index if not exists email_events_processed_at_idx on public.email_events(processed_at);

alter table public.email_events enable row level security;

-- Email webhook events are server-only operational records.
-- The app does not expose user-facing RLS policies for this table.
