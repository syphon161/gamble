-- GambleSpass v5: server-side admin checks
-- Run in Supabase SQL Editor. Enforces head-admin role checks for admin RPCs.

create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

alter table public.app_settings enable row level security;

drop policy if exists "app settings select authenticated" on public.app_settings;
create policy "app settings select authenticated"
on public.app_settings for select
to authenticated
using (true);

drop policy if exists "app settings head admin write" on public.app_settings;
create policy "app settings head admin write"
on public.app_settings for all
to authenticated
using (auth.uid() = 'b996d7b7-668a-42b2-a1d8-afd0b6f90e34'::uuid)
with check (auth.uid() = 'b996d7b7-668a-42b2-a1d8-afd0b6f90e34'::uuid);

grant select on public.app_settings to authenticated;
grant insert, update, delete on public.app_settings to authenticated;

create table if not exists public.audit_log (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  actor_id uuid references auth.users(id) on delete set null,
  actor_name text,
  action text not null,
  target_type text,
  target_id text,
  details jsonb not null default '{}'::jsonb
);

alter table public.audit_log enable row level security;

drop policy if exists "audit log head admin select" on public.audit_log;
create policy "audit log head admin select"
on public.audit_log for select
to authenticated
using (auth.uid() = 'b996d7b7-668a-42b2-a1d8-afd0b6f90e34'::uuid);

drop policy if exists "audit log no direct insert" on public.audit_log;
create policy "audit log no direct insert"
on public.audit_log for insert
to authenticated
with check (false);

grant select on public.audit_log to authenticated;

drop function if exists public.is_head_admin();
create or replace function public.is_head_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select auth.uid() = 'b996d7b7-668a-42b2-a1d8-afd0b6f90e34'::uuid;
$$;

revoke all on function public.is_head_admin() from public;
grant execute on function public.is_head_admin() to authenticated;

drop function if exists public.admin_log_action(text, text, text, jsonb);
create or replace function public.admin_log_action(
  p_action text,
  p_target_type text default null,
  p_target_id text default null,
  p_details jsonb default '{}'::jsonb
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
begin
  if not public.is_head_admin() then
    raise exception 'forbidden: head admin only';
  end if;

  select player_name into v_name from public.profiles where id = auth.uid();

  insert into public.audit_log(actor_id, actor_name, action, target_type, target_id, details)
  values (
    auth.uid(),
    coalesce(v_name, 'Head Admin'),
    coalesce(nullif(trim(p_action), ''), 'unknown'),
    nullif(trim(coalesce(p_target_type,'')), ''),
    nullif(trim(coalesce(p_target_id,'')), ''),
    coalesce(p_details, '{}'::jsonb)
  );
end;
$$;

revoke all on function public.admin_log_action(text, text, text, jsonb) from public;
grant execute on function public.admin_log_action(text, text, text, jsonb) to authenticated;

drop function if exists public.admin_get_audit_log(integer);
create or replace function public.admin_get_audit_log(p_limit integer default 30)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_rows jsonb;
begin
  if not public.is_head_admin() then
    raise exception 'forbidden: head admin only';
  end if;

  select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb)
  into v_rows
  from (
    select id, created_at, actor_id, actor_name, action, target_type, target_id, details
    from public.audit_log
    order by created_at desc
    limit greatest(1, least(coalesce(p_limit, 30), 200))
  ) t;

  return jsonb_build_object('ok', true, 'rows', v_rows);
end;
$$;

revoke all on function public.admin_get_audit_log(integer) from public;
grant execute on function public.admin_get_audit_log(integer) to authenticated;

drop function if exists public.admin_delete_account(uuid);
create or replace function public.admin_delete_account(p_target_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
  v_deleted integer := 0;
begin
  if not public.is_head_admin() then
    raise exception 'forbidden: head admin only';
  end if;
  if p_target_user_id is null then
    raise exception 'target user id required';
  end if;
  if p_target_user_id = auth.uid() then
    raise exception 'cannot delete own head admin account';
  end if;

  select player_name into v_name from public.profiles where id = p_target_user_id;

  delete from public.profiles where id = p_target_user_id;
  get diagnostics v_deleted = row_count;

  if v_deleted < 1 then
    raise exception 'account not found';
  end if;

  insert into public.audit_log(actor_id, actor_name, action, target_type, target_id, details)
  values (auth.uid(), 'Head Admin', 'delete_account', 'user', p_target_user_id::text, jsonb_build_object('player_name', v_name));

  return jsonb_build_object('ok', true, 'deleted', v_deleted, 'user_id', p_target_user_id, 'player_name', v_name);
end;
$$;

revoke all on function public.admin_delete_account(uuid) from public;
grant execute on function public.admin_delete_account(uuid) to authenticated;

drop function if exists public.get_app_settings();
create or replace function public.get_app_settings()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_settings jsonb;
begin
  select coalesce(jsonb_object_agg(key, value), '{}'::jsonb)
  into v_settings
  from public.app_settings;

  return coalesce(v_settings, '{}'::jsonb);
end;
$$;

revoke all on function public.get_app_settings() from public;
grant execute on function public.get_app_settings() to authenticated;

drop function if exists public.admin_set_jonas_chat_settings(boolean, integer);
create or replace function public.admin_set_jonas_chat_settings(
  p_enabled boolean default true,
  p_interval_minutes integer default 30
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_value jsonb;
begin
  if not public.is_head_admin() then
    raise exception 'forbidden: head admin only';
  end if;

  v_value := jsonb_build_object(
    'enabled', coalesce(p_enabled, true),
    'interval_minutes', greatest(1, least(coalesce(p_interval_minutes, 30), 240))
  );

  insert into public.app_settings(key, value, updated_at, updated_by)
  values ('jonas_chat', v_value, now(), auth.uid())
  on conflict (key) do update
    set value = excluded.value,
        updated_at = now(),
        updated_by = auth.uid();

  insert into public.audit_log(actor_id, actor_name, action, target_type, target_id, details)
  values (auth.uid(), 'Head Admin', 'set_jonas_chat_settings', 'app_settings', 'jonas_chat', v_value);

  return jsonb_build_object('ok', true, 'jonas_chat', v_value);
end;
$$;

revoke all on function public.admin_set_jonas_chat_settings(boolean, integer) from public;
grant execute on function public.admin_set_jonas_chat_settings(boolean, integer) to authenticated;

drop function if exists public.admin_adjust_balance(integer, integer, text);
create or replace function public.admin_adjust_balance(
  p_delta integer default 0,
  p_set_value integer default null,
  p_reason text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_balance integer;
  v_new_balance integer;
begin
  if not public.is_head_admin() then
    raise exception 'forbidden: head admin only';
  end if;

  select balance into v_balance from public.profiles where id = auth.uid() for update;
  if not found then
    raise exception 'profile not found';
  end if;

  if p_set_value is not null then
    v_new_balance := greatest(0, least(p_set_value, 2147483647));
  else
    v_new_balance := greatest(0, least(coalesce(v_balance,0) + coalesce(p_delta,0), 2147483647));
  end if;

  update public.profiles
  set balance = v_new_balance,
      updated_at = now()
  where id = auth.uid();

  insert into public.audit_log(actor_id, actor_name, action, target_type, target_id, details)
  values (
    auth.uid(),
    'Head Admin',
    'adjust_balance',
    'profile',
    auth.uid()::text,
    jsonb_build_object('before', v_balance, 'after', v_new_balance, 'delta', p_delta, 'set_value', p_set_value, 'reason', coalesce(p_reason,''))
  );

  return jsonb_build_object('ok', true, 'balance', v_new_balance);
end;
$$;

revoke all on function public.admin_adjust_balance(integer, integer, text) from public;
grant execute on function public.admin_adjust_balance(integer, integer, text) to authenticated;

-- Keep profile deletes locked down by default; admin deletion goes through RPC.
drop policy if exists "head admin can delete profiles" on public.profiles;
create policy "head admin can delete profiles"
on public.profiles for delete
to authenticated
using (public.is_head_admin());
