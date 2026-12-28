-- R’MiM V6: private, per-account sync storage
-- Run once in Supabase Dashboard > SQL Editor.
create table if not exists public.app_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated bigint not null default 0
);

alter table public.app_state enable row level security;

-- Remove all existing policies on this table before installing strict owner-only policies.
do $$
declare p record;
begin
  for p in select policyname from pg_policies where schemaname='public' and tablename='app_state' loop
    execute format('drop policy if exists %I on public.app_state', p.policyname);
  end loop;
end $$;

revoke all on public.app_state from anon;
grant select, insert, update, delete on public.app_state to authenticated;

create policy "read own RMiM state" on public.app_state
  for select to authenticated using (auth.uid() = user_id);
create policy "insert own RMiM state" on public.app_state
  for insert to authenticated with check (auth.uid() = user_id);
create policy "update own RMiM state" on public.app_state
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "delete own RMiM state" on public.app_state
  for delete to authenticated using (auth.uid() = user_id);
