-- GambleSpaß v2: Profilbilder + Global Chat
-- Im Supabase SQL Editor ausführen (nachdem supabase_setup.sql schon lief)

-- 1) Profilbild-URL am Profil
alter table public.profiles add column if not exists avatar_url text;

-- 2) Leaderboard-View um Avatar erweitern
drop view if exists public.leaderboard_public;
create view public.leaderboard_public as
select
  id,
  player_name,
  balance,
  spins,
  last_win,
  avatar_url,
  updated_at
from public.profiles
where coalesce(player_name, '') <> ''
  and lower(player_name) <> 'admin';

grant select on public.leaderboard_public to anon, authenticated;

-- 3) Global Chat
create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  player_name text not null default 'GAST' check (char_length(player_name) <= 24),
  avatar_url text,
  message text not null check (char_length(message) <= 500),
  kind text not null default 'user' check (kind in ('user','jonas','system')),
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_created_at_idx on public.chat_messages (created_at desc);

alter table public.chat_messages enable row level security;

drop policy if exists "chat select authenticated" on public.chat_messages;
create policy "chat select authenticated"
on public.chat_messages for select
to authenticated
using (true);

drop policy if exists "chat insert own" on public.chat_messages;
create policy "chat insert own"
on public.chat_messages for insert
to authenticated
with check (auth.uid() = user_id);

-- Optional: alte Nachrichten automatisch begrenzen (manuell ausführbar)
-- delete from public.chat_messages where id not in (select id from public.chat_messages order by created_at desc limit 500);

-- 4) Storage Bucket für Avatare (im Dashboard anlegen, falls SQL hier nicht reicht)
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- Storage Policies (Avatar Upload nur in eigenen Ordner)
drop policy if exists "Avatar images are publicly accessible" on storage.objects;
create policy "Avatar images are publicly accessible"
on storage.objects for select
to public
using (bucket_id = 'avatars');

drop policy if exists "Users can upload own avatar" on storage.objects;
create policy "Users can upload own avatar"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users can update own avatar" on storage.objects;
create policy "Users can update own avatar"
on storage.objects for update
to authenticated
using (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users can delete own avatar" on storage.objects;
create policy "Users can delete own avatar"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
);
