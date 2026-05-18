create table if not exists public.stripe_events (
  id text primary key,
  type text not null,
  processed_at timestamptz,
  payload jsonb not null default '{}'::jsonb
);

create index if not exists stripe_events_type_idx on public.stripe_events(type);
create index if not exists stripe_events_processed_at_idx on public.stripe_events(processed_at desc);
