-- GambleSpaß: Supabase setup (in Supabase SQL Editor ausführen)
-- Ziel: echte Accounts ohne Pflicht-Login/E-Mail (Anonymous Auth)

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  player_name text not null default 'GAST' check (char_length(player_name) <= 24),
  balance integer not null default 10000,
  bet_index integer not null default 3,
  spins integer not null default 0,
  free_spins integer not null default 0,
  last_win integer not null default 0,
  game_over boolean not null default false,
  communist boolean not null default false,
  communist_spins integer not null default 0,
  communist_spins_left integer not null default 0,
  warnings_seen jsonb not null default '[]'::jsonb,
  god boolean not null default false,
  admin boolean not null default false,
  muted boolean not null default false,
  music_enabled boolean not null default true,
  turbo boolean not null default false,
  jonas_enabled boolean not null default false,
  jonas_intro_seen boolean not null default false,
  jonas_chat_history jsonb not null default '[]'::jsonb,
  last_result text not null default '',
  grid jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;

drop policy if exists "profiles select own" on public.profiles;
create policy "profiles select own"
on public.profiles for select
using (auth.uid() = id);

drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own"
on public.profiles for insert
with check (auth.uid() = id);

drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

-- Leaderboard: nur die noetigsten Felder fuer alle lesbar
-- (Name, Balance, Spins). Keine sensiblen Daten.
drop view if exists public.leaderboard_public;
create view public.leaderboard_public as
select
  id,
  player_name,
  balance,
  spins,
  last_win,
  updated_at
from public.profiles
where coalesce(player_name, '') <> ''
  and lower(player_name) <> 'admin';

grant select on public.leaderboard_public to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
