-- =========================================================
-- Syd Braids — Core admin tables (defensive)
-- Run this ONLY if `businesses` / `business_admins` do not
-- already exist in your live Supabase project. Every
-- statement is IF NOT EXISTS / safe to re-run.
--
-- If these tables already exist with different column names,
-- STOP and tell Claude the real schema instead of running this —
-- running it against a mismatched existing table can conflict.
-- =========================================================

create extension if not exists "pgcrypto";

create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  whatsapp_number text,
  created_at timestamptz not null default now()
);

create table if not exists business_admins (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'admin',
  created_at timestamptz not null default now(),
  unique (business_id, user_id)
);

alter table businesses enable row level security;
alter table business_admins enable row level security;

-- Admins can read their own business
drop policy if exists "admin read own business" on businesses;
create policy "admin read own business"
  on businesses for select
  using (
    exists (
      select 1 from business_admins
      where business_admins.business_id = businesses.id
        and business_admins.user_id = auth.uid()
    )
  );

-- Admins can read their own membership row (needed to look up their business_id)
drop policy if exists "admin read own membership" on business_admins;
create policy "admin read own membership"
  on business_admins for select
  using (user_id = auth.uid());

-- =========================================================
-- One-time setup for Syd (no public signup, per the brief):
-- 1. Supabase Dashboard → Authentication → Users → Add user
--    (create Syd's email + password there directly)
-- 2. Then run, filling in the real values:
--
-- insert into businesses (id, name, whatsapp_number)
-- values ('00000000-0000-0000-0000-000000000000', 'Syd Braids', '2348012345678')
-- on conflict (id) do nothing;
--
-- insert into business_admins (business_id, user_id)
-- values (
--   '00000000-0000-0000-0000-000000000000',       -- businesses.id above
--   'PASTE-THE-AUTH-USER-UUID-HERE'                -- from Authentication → Users
-- );
-- =========================================================
