-- Granular per-user CRM permissions.
alter table public.staff_profiles
  add column if not exists permissions jsonb not null default '{}'::jsonb;
