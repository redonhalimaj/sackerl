-- F3: atomic create-or-repair of the caller's household and owner membership.
-- Replaces the client's two-request household + membership insert, which could leave a household
-- without membership (race or failed second request), denying every member-gated feature.
-- Decision brief: docs/council/F3-household-membership.md (Option 1 plus one-off backfill).

create or replace function public.ensure_household(p_name text default null)
returns public.households
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_household public.households;
  v_household_id uuid;
begin
  if v_uid is null then
    raise sqlstate 'PT401' using message = 'Authentication required.',
      detail = '{"code":"AUTH_REQUIRED"}';
  end if;

  -- Serialize all ensure calls for this user so lockstep callers see one outcome.
  perform pg_advisory_xact_lock(hashtextextended('ensure_household:' || v_uid::text, 0));

  -- Any existing membership wins (including membership in another user's household).
  select hm.household_id into v_household_id
  from public.household_members hm
  where hm.user_id = v_uid
  order by hm.household_id
  limit 1;

  if v_household_id is not null then
    select h.* into v_household from public.households h where h.id = v_household_id;
    return v_household;
  end if;

  -- The households.owner_id FK needs the profile row; create it from auth.users exactly as the
  -- on_auth_user_created trigger does. Never overwrites an existing profile.
  if not exists (select 1 from public.users u where u.id = v_uid) then
    insert into public.users (id, email, locale, created_at)
    select au.id,
      coalesce(au.email, ''),
      coalesce(nullif(lower(substring(replace(au.raw_user_meta_data ->> 'locale', '_', '-') from '^[a-z]{2}')), ''), 'de'),
      coalesce(au.created_at, now())
    from auth.users au
    where au.id = v_uid
    on conflict (id) do nothing;

    if not found and not exists (select 1 from public.users u where u.id = v_uid) then
      raise sqlstate 'PT404' using message = 'User profile not found.',
        detail = '{"code":"PROFILE_NOT_FOUND"}';
    end if;
  end if;

  -- Create, or reuse an owned household that lacks membership (orphan repair).
  insert into public.households (owner_id, name)
  values (v_uid, coalesce(nullif(trim(p_name), ''), 'My household'))
  on conflict (owner_id) do nothing;

  select h.* into strict v_household from public.households h where h.owner_id = v_uid;

  insert into public.household_members (household_id, user_id, role)
  values (v_household.id, v_uid, 'owner')
  on conflict do nothing;

  if not exists (
    select 1 from public.household_members hm
    where hm.household_id = v_household.id and hm.user_id = v_uid
  ) then
    raise sqlstate 'PT409' using message = 'Household membership could not be ensured.',
      detail = '{"code":"HOUSEHOLD_MEMBERSHIP_CONFLICT"}';
  end if;

  return v_household;
end;
$$;

revoke all on function public.ensure_household(text) from public, anon, service_role;
grant execute on function public.ensure_household(text) to authenticated;

-- One-off backfill: owners of a household with no membership anywhere become its owner member.
insert into public.household_members (household_id, user_id, role)
select h.id, h.owner_id, 'owner'
from public.households h
where not exists (select 1 from public.household_members hm where hm.user_id = h.owner_id)
on conflict do nothing;
