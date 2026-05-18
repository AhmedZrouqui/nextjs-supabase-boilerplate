create table if not exists public.billing_customers (
  id uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  stripe_customer_id text not null,
  stripe_price_id text,
  status text not null,
  cancel_at_period_end boolean not null default false,
  current_period_start timestamptz,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists subscriptions_user_id_idx on public.subscriptions(user_id);
create index if not exists subscriptions_stripe_customer_id_idx on public.subscriptions(stripe_customer_id);

alter table public.billing_customers enable row level security;
alter table public.subscriptions enable row level security;

drop trigger if exists set_billing_customers_updated_at on public.billing_customers;
create trigger set_billing_customers_updated_at
before update on public.billing_customers
for each row
execute function public.set_updated_at();

drop trigger if exists set_subscriptions_updated_at on public.subscriptions;
create trigger set_subscriptions_updated_at
before update on public.subscriptions
for each row
execute function public.set_updated_at();

-- Users can select only their own Stripe customer mapping.
drop policy if exists "Billing customers are selectable by owner" on public.billing_customers;
create policy "Billing customers are selectable by owner"
on public.billing_customers
for select
to authenticated
using (auth.uid() = id);

-- Users can insert only their own Stripe customer mapping during checkout creation.
drop policy if exists "Billing customers are insertable by owner" on public.billing_customers;
create policy "Billing customers are insertable by owner"
on public.billing_customers
for insert
to authenticated
with check (auth.uid() = id);

-- Users can select only their own subscriptions.
drop policy if exists "Subscriptions are selectable by owner" on public.subscriptions;
create policy "Subscriptions are selectable by owner"
on public.subscriptions
for select
to authenticated
using (auth.uid() = user_id);
