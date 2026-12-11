-- LoansBharti 2.0: lead CRM foundation
-- Run this in Supabase SQL Editor. Never expose the service-role key in browser code.

create extension if not exists pgcrypto;

create table if not exists public.staff_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('admin','agent')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  full_name text not null,
  phone text not null,
  city text not null,
  company text,
  monthly_emi numeric(14,2),
  outstanding_amount numeric(14,2),
  income_range text,
  product_interest text not null default 'Debt Consolidation',
  consent boolean not null default false,
  consent_text text,
  source text not null default 'Website',
  landing_page text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  status text not null default 'new'
    check (status in ('new','assigned','contacted','follow_up','qualified','not_eligible','converted','closed')),
  assigned_to uuid references public.staff_profiles(user_id) on delete set null,
  next_follow_up_at timestamptz,
  notes text,
  last_contacted_at timestamptz,
  constraint leads_phone_format check (phone ~ '^[6-9][0-9]{9}$'),
  constraint leads_consent_required check (consent = true)
);

create index if not exists leads_created_at_idx on public.leads(created_at desc);
create index if not exists leads_status_idx on public.leads(status);
create index if not exists leads_assigned_to_idx on public.leads(assigned_to);
create index if not exists leads_phone_idx on public.leads(phone);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at before update on public.leads
for each row execute function public.set_updated_at();

alter table public.staff_profiles enable row level security;
alter table public.leads enable row level security;

-- Browser users cannot directly read/write leads or staff profiles.
-- The Cloudflare Worker uses the service-role key after verifying staff identity and role.
revoke all on public.leads from anon, authenticated;
revoke all on public.staff_profiles from anon, authenticated;
grant usage on schema public to anon, authenticated;
