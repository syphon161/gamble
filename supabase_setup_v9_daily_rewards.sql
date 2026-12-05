-- GambleSpass: Daily Reward (v9) setup
-- Run in Supabase SQL Editor. Idempotent.

create table if not exists public.daily_reward_claims (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  claim_day date not null,
  streak integer not null check (streak between 1 and 7),
  reward integer not null check (reward >= 0),
  created_at timestamptz not null default now(),
  unique (user_id, claim_day)
);

create index if not exists daily_reward_claims_user_day_idx
  on public.daily_reward_claims (user_id, claim_day desc);

alter table public.daily_reward_claims enable row level security;

drop policy if exists "daily_reward_claims select own" on public.daily_reward_claims;
create policy "daily_reward_claims select own"
on public.daily_reward_claims for select
using (auth.uid() = user_id);

-- No direct insert/update/delete for clients; use RPC.

grant select on public.daily_reward_claims to authenticated;

create or replace function public.get_daily_reward_state()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date := (now() at time zone 'utc')::date;
  v_last_day date;
  v_last_streak integer := 0;
  v_can_claim boolean := false;
  v_next_streak integer := 1;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_authenticated');
  end if;

  select c.claim_day, c.streak
    into v_last_day, v_last_streak
  from public.daily_reward_claims c
  where c.user_id = v_uid
  order by c.claim_day desc
  limit 1;

  if v_last_day is null then
    v_can_claim := true;
    v_next_streak := 1;
  elsif v_last_day = v_today then
    v_can_claim := false;
    v_next_streak := case when v_last_streak >= 7 then 1 else v_last_streak + 1 end;
  elsif v_last_day = (v_today - interval '1 day')::date then
    v_can_claim := true;
    v_next_streak := case when v_last_streak >= 7 then 1 else v_last_streak + 1 end;
  else
    v_can_claim := true;
    v_next_streak := 1;
    v_last_streak := 0; -- streak broken (for display)
  end if;

  return jsonb_build_object(
    'ok', true,
    'today', v_today::text,
    'streak', coalesce(v_last_streak, 0),
    'can_claim', v_can_claim,
    'next_streak', v_next_streak,
    'last_claim_day', v_last_day
  );
end;
$$;

create or replace function public.claim_daily_reward()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date := (now() at time zone 'utc')::date;
  v_last_day date;
  v_last_streak integer := 0;
  v_new_streak integer := 1;
  v_reward integer := 0;
  v_balance integer := null;
  v_rewards integer[] := array[500,750,1000,1500,2000,3000,5000];
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_authenticated');
  end if;

  -- Ensure profile exists
  insert into public.profiles (id)
  values (v_uid)
  on conflict (id) do nothing;

  -- Lock last claim row for this user to prevent race/double claim
  perform pg_advisory_xact_lock(hashtext('daily_reward:' || v_uid::text));

  select c.claim_day, c.streak
    into v_last_day, v_last_streak
  from public.daily_reward_claims c
  where c.user_id = v_uid
  order by c.claim_day desc
  limit 1;

  if v_last_day = v_today then
    select p.balance into v_balance from public.profiles p where p.id = v_uid;
    return jsonb_build_object(
      'ok', false,
      'reason', 'already_claimed',
      'streak', coalesce(v_last_streak, 0),
      'balance', v_balance
    );
  end if;

  if v_last_day = (v_today - interval '1 day')::date then
    v_new_streak := case when coalesce(v_last_streak,0) >= 7 then 1 else coalesce(v_last_streak,0) + 1 end;
  else
    v_new_streak := 1;
  end if;

  v_reward := v_rewards[v_new_streak];

  insert into public.daily_reward_claims (user_id, claim_day, streak, reward)
  values (v_uid, v_today, v_new_streak, v_reward);

  update public.profiles
  set balance = coalesce(balance, 0) + v_reward,
      updated_at = now()
  where id = v_uid
  returning balance into v_balance;

  return jsonb_build_object(
    'ok', true,
    'reward', v_reward,
    'streak', v_new_streak,
    'balance', v_balance,
    'today', v_today::text
  );
end;
$$;

revoke all on function public.get_daily_reward_state() from public;
revoke all on function public.claim_daily_reward() from public;
grant execute on function public.get_daily_reward_state() to authenticated;
grant execute on function public.claim_daily_reward() to authenticated;
