-- GambleSpaß v4: Chat-Moderation (Head Admin)
-- Im Supabase SQL Editor ausführen.

-- 1) Timeouts
create table if not exists public.chat_timeouts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  player_name text,
  until_at timestamptz not null,
  reason text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.chat_timeouts enable row level security;

drop policy if exists "chat timeouts select authenticated" on public.chat_timeouts;
create policy "chat timeouts select authenticated"
on public.chat_timeouts for select
to authenticated
using (true);

drop policy if exists "head admin manage chat timeouts" on public.chat_timeouts;
create policy "head admin manage chat timeouts"
on public.chat_timeouts for all
to authenticated
using (auth.uid() = 'b996d7b7-668a-42b2-a1d8-afd0b6f90e34'::uuid)
with check (auth.uid() = 'b996d7b7-668a-42b2-a1d8-afd0b6f90e34'::uuid);

grant select on public.chat_timeouts to authenticated;
grant insert, update, delete on public.chat_timeouts to authenticated;

-- 2) Head Admin darf Chat-Nachrichten löschen
drop policy if exists "head admin can delete chat messages" on public.chat_messages;
create policy "head admin can delete chat messages"
on public.chat_messages for delete
to authenticated
using (auth.uid() = 'b996d7b7-668a-42b2-a1d8-afd0b6f90e34'::uuid);

grant delete on public.chat_messages to authenticated;

-- 3) Chat-Insert blocken, wenn User getimeoutet ist
drop policy if exists "chat insert own" on public.chat_messages;
create policy "chat insert own"
on public.chat_messages for insert
to authenticated
with check (
  auth.uid() = user_id
  and not exists (
    select 1 from public.chat_timeouts t
    where t.user_id = auth.uid()
      and t.until_at > now()
  )
);
