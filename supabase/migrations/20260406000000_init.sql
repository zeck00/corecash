-- Core Cash Database Schema
-- Run this in Supabase SQL Editor

-- ============================================
-- PROFILES TABLE (auto-created on signup)
-- ============================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  shop_name text,
  created_at timestamptz default now() not null
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================
-- CORES TABLE
-- ============================================
create table public.cores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  part_name text not null,
  supplier text,
  deposit_amount numeric(10,2) not null,
  return_deadline date not null,
  vin text check (char_length(vin) <= 17),
  notes text,
  status text not null default 'pending'
    check (status in ('pending', 'returned', 'refunded', 'disputed', 'lost')),
  refund_amount numeric(10,2),
  returned_at timestamptz,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

alter table public.cores enable row level security;

create policy "Users can view own cores"
  on public.cores for select
  using (auth.uid() = user_id);

create policy "Users can insert own cores"
  on public.cores for insert
  with check (auth.uid() = user_id);

create policy "Users can update own cores"
  on public.cores for update
  using (auth.uid() = user_id);

create policy "Users can delete own cores"
  on public.cores for delete
  using (auth.uid() = user_id);

-- Auto-update updated_at
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger cores_updated_at
  before update on public.cores
  for each row execute function public.update_updated_at();

-- Indexes
create index idx_cores_user_status on public.cores(user_id, status);
create index idx_cores_deadline on public.cores(return_deadline);
create index idx_cores_user_created on public.cores(user_id, created_at);

-- ============================================
-- REMINDERS_SENT TABLE (dedup)
-- ============================================
create table public.reminders_sent (
  id uuid primary key default gen_random_uuid(),
  core_id uuid not null references public.cores(id) on delete cascade,
  reminder_type text not null check (reminder_type in ('7_day', '3_day', '1_day')),
  sent_at timestamptz default now() not null,
  constraint uq_reminders_sent_core_type unique (core_id, reminder_type)
);

alter table public.reminders_sent enable row level security;

-- Only service role can access reminders_sent (no user RLS policies)
