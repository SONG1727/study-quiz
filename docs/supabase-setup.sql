-- StudyQuiz Multi-User Cloud Sync Schema for Supabase
-- Run this script once inside Supabase SQL Editor (Project -> SQL Editor -> New query)

create table if not exists public.user_study_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_study_data enable row level security;

grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.user_study_data to authenticated;

drop policy if exists "study_data_select_own" on public.user_study_data;
create policy "study_data_select_own"
  on public.user_study_data
  for select
  using (auth.uid() = user_id);

drop policy if exists "study_data_insert_own" on public.user_study_data;
create policy "study_data_insert_own"
  on public.user_study_data
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "study_data_update_own" on public.user_study_data;
create policy "study_data_update_own"
  on public.user_study_data
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "study_data_delete_own" on public.user_study_data;
create policy "study_data_delete_own"
  on public.user_study_data
  for delete
  using (auth.uid() = user_id);
