-- GambleSpaß v3: Head-Admin darf andere Profile löschen
-- WICHTIG: Ersetze DIE_UID_HIER mit der Head-Admin UID (steht im Admin Panel).
-- Im Supabase SQL Editor ausführen.

-- Option A: Head-Admin darf beliebige Profile löschen
drop policy if exists "head admin can delete profiles" on public.profiles;
create policy "head admin can delete profiles"
on public.profiles for delete
to authenticated
using (auth.uid() = 'DIE_UID_HIER'::uuid);

-- Optional: Head-Admin darf Profile lesen (für volle Einsicht direkt aus profiles)
drop policy if exists "head admin can select all profiles" on public.profiles;
create policy "head admin can select all profiles"
on public.profiles for select
to authenticated
using (auth.uid() = 'DIE_UID_HIER'::uuid);

-- Optional: Head-Admin darf Profile updaten (z.B. bannen/resetten)
drop policy if exists "head admin can update all profiles" on public.profiles;
create policy "head admin can update all profiles"
on public.profiles for update
to authenticated
using (auth.uid() = 'DIE_UID_HIER'::uuid)
with check (auth.uid() = 'DIE_UID_HIER'::uuid);
