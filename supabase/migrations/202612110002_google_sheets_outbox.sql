-- Durable Google Sheets delivery outbox for LoansBharti CRM.
-- Every CRM lead creates an outbox row in the same database transaction.
create table if not exists public.lead_sheet_outbox (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null unique references public.leads(id) on delete cascade,
  payload jsonb not null,
  attempts integer not null default 0,
  next_attempt_at timestamptz not null default now(),
  delivered_at timestamptz,
  last_error text,
  created_at timestamptz not null default now()
);

create index if not exists lead_sheet_outbox_pending_idx
  on public.lead_sheet_outbox(next_attempt_at, created_at)
  where delivered_at is null;

alter table public.lead_sheet_outbox enable row level security;
revoke all on public.lead_sheet_outbox from anon, authenticated;

create or replace function public.enqueue_lead_for_sheet_sync()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.lead_sheet_outbox (lead_id, payload)
  values (
    new.id,
    jsonb_build_object(
      'lead_id', new.id::text,
      'name', new.full_name,
      'phone', new.phone,
      'city', new.city,
      'income', coalesce(new.income_range, ''),
      'emi', coalesce(new.monthly_emi::text, ''),
      'consent', case when new.consent then 'Yes' else 'No' end,
      'leadSource', new.source,
      'salary', coalesce(new.income_range, ''),
      'loan', coalesce(new.monthly_emi::text, ''),
      'page', coalesce(new.landing_page, ''),
      'time', new.created_at::text
    )
  )
  on conflict (lead_id) do nothing;
  return new;
end;
$$;

drop trigger if exists leads_enqueue_sheet_sync on public.leads;
create trigger leads_enqueue_sheet_sync
after insert on public.leads
for each row execute function public.enqueue_lead_for_sheet_sync();
