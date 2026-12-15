-- در Supabase: SQL Editor → اجرا
create table if not exists app_state(
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated bigint not null default 0
);
alter table app_state enable row level security;
create policy "own row" on app_state for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
