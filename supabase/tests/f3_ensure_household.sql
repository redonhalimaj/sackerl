-- F3: ensure_household contract, backfill and negative cases. Run after all migrations on the
-- populated F3 replay (f3_legacy_seed.sql loaded before the F3 migration). One rollback-only
-- transaction; do not add --single-transaction.
\set ON_ERROR_STOP on
begin;
create or replace function pg_temp.expect(condition boolean, message text) returns void
language plpgsql as $$ begin if condition is not true then raise exception '%', message; end if; end; $$;
create or replace function pg_temp.expect_error(command text, expected_state text, expected_code text default null)
returns void language plpgsql as $$
declare v_state text; v_detail text;
begin
  begin execute command;
  exception when others then
    get stacked diagnostics v_state = returned_sqlstate, v_detail = pg_exception_detail;
    if v_state <> expected_state then raise exception 'Expected %, got %: %', expected_state, v_state, sqlerrm; end if;
    if expected_code is not null and coalesce(v_detail, '') not like '%"code":"' || expected_code || '"%' then
      raise exception 'Expected detail %, got %', expected_code, v_detail;
    end if;
    return;
  end;
  raise exception 'Expected SQLSTATE % but statement succeeded.', expected_state;
end; $$;

-- Contract: definer, search_path, grants.
do $$ begin
  perform pg_temp.expect((select prosecdef and proconfig @> array['search_path=public, pg_temp']
    from pg_proc where oid = 'public.ensure_household(text)'::regprocedure), 'ensure_household definer/search_path');
  perform pg_temp.expect(has_function_privilege('authenticated', 'public.ensure_household(text)', 'EXECUTE')
    and not has_function_privilege('anon', 'public.ensure_household(text)', 'EXECUTE')
    and not has_function_privilege('service_role', 'public.ensure_household(text)', 'EXECUTE'),
    'ensure_household grants');
end $$;

-- Backfill (populated upgrade): A's orphan repaired; C (member elsewhere) not backfilled; B unchanged.
do $$ begin
  perform pg_temp.expect(exists (select 1 from public.household_members where user_id = 'f3000000-0000-4000-8000-00000000000a'
    and household_id = 'f3000000-0000-4000-8000-0000000000a1' and role = 'owner'), 'backfill repaired A');
  perform pg_temp.expect((select household_id from public.household_members where user_id = 'f3000000-0000-4000-8000-00000000000c')
    = 'f3000000-0000-4000-8000-0000000000b1', 'C kept membership in B household');
  perform pg_temp.expect((select count(*) from public.household_members where household_id = 'f3000000-0000-4000-8000-0000000000c1') = 0,
    'C orphan not backfilled');
end $$;

-- Anon is rejected by grant.
set local role anon;
select pg_temp.expect_error('select public.ensure_household()', '42501');
reset role;

-- Authenticated without a uid claim is rejected with a coded error.
set local role authenticated;
select set_config('request.jwt.claim.sub', '', true);
select pg_temp.expect_error('select public.ensure_household()', 'PT401', 'AUTH_REQUIRED');
reset role;

-- Fresh user: creates household + owner membership (and profile via auth.users); idempotent.
insert into auth.users (id, email) values ('f3000000-0000-4000-8000-00000000000d', 'd@f3.test');
delete from public.users where id = 'f3000000-0000-4000-8000-00000000000d';
set local role authenticated;
select set_config('request.jwt.claim.sub', 'f3000000-0000-4000-8000-00000000000d', true);
create temp table f3_first as select * from public.ensure_household('  Kitchen  ');
create temp table f3_second as select * from public.ensure_household('Ignored');
do $$ begin
  perform pg_temp.expect((select name from f3_first) = 'Kitchen', 'name trimmed');
  perform pg_temp.expect((select id from f3_first) = (select id from f3_second), 'idempotent id');
  perform pg_temp.expect(public.is_household_member((select id from f3_first)), 'member after ensure');
end $$;
reset role;
do $$ begin
  perform pg_temp.expect((select count(*) from public.households where owner_id = 'f3000000-0000-4000-8000-00000000000d') = 1, 'one household');
  perform pg_temp.expect((select count(*) from public.household_members where user_id = 'f3000000-0000-4000-8000-00000000000d') = 1, 'one membership');
  perform pg_temp.expect(exists (select 1 from public.users where id = 'f3000000-0000-4000-8000-00000000000d'), 'profile created');
end $$;

-- Default name for blank input.
insert into auth.users (id, email) values ('f3000000-0000-4000-8000-00000000000e', 'e@f3.test');
set local role authenticated;
select set_config('request.jwt.claim.sub', 'f3000000-0000-4000-8000-00000000000e', true);
do $$ begin
  perform pg_temp.expect((select name from public.ensure_household('   ')) = 'My household', 'default name');
end $$;
reset role;

-- Orphan created after the migration (failed membership POST) is repaired, same household id.
insert into auth.users (id, email) values ('f3000000-0000-4000-8000-00000000000f', 'f@f3.test');
insert into public.households (id, owner_id, name)
  values ('f3000000-0000-4000-8000-0000000000f1', 'f3000000-0000-4000-8000-00000000000f', 'F orphan');
set local role authenticated;
select set_config('request.jwt.claim.sub', 'f3000000-0000-4000-8000-00000000000f', true);
do $$ begin
  perform pg_temp.expect((select id from public.ensure_household('New name')) = 'f3000000-0000-4000-8000-0000000000f1', 'orphan repaired same id');
  perform pg_temp.expect((select name from public.households where id = 'f3000000-0000-4000-8000-0000000000f1') = 'F orphan', 'orphan name kept');
  perform pg_temp.expect(public.is_household_member('f3000000-0000-4000-8000-0000000000f1'), 'orphan owner now member');
end $$;
reset role;
do $$ begin
  perform pg_temp.expect((select count(*) from public.households where owner_id = 'f3000000-0000-4000-8000-00000000000f') = 1, 'no second household');
end $$;

-- Member elsewhere (C): returns B's household, creates nothing, leaves C's orphan untouched.
set local role authenticated;
select set_config('request.jwt.claim.sub', 'f3000000-0000-4000-8000-00000000000c', true);
do $$ begin
  perform pg_temp.expect((select id from public.ensure_household()) = 'f3000000-0000-4000-8000-0000000000b1', 'member elsewhere returns that household');
end $$;
reset role;
do $$ begin
  perform pg_temp.expect((select count(*) from public.household_members where user_id = 'f3000000-0000-4000-8000-00000000000c') = 1, 'C one membership');
  perform pg_temp.expect((select count(*) from public.households where owner_id = 'f3000000-0000-4000-8000-00000000000c') = 1, 'C no new household');
  perform pg_temp.expect((select count(*) from public.household_members where household_id = 'f3000000-0000-4000-8000-0000000000c1') = 0, 'C orphan untouched');
end $$;

-- Cross-user: G's call cannot touch A or B; the function takes no user id and A/B rows are unchanged.
insert into auth.users (id, email) values ('f3000000-0000-4000-8000-000000000010', 'g@f3.test');
create temp table f3_before as
  select (select count(*) from public.household_members where household_id in ('f3000000-0000-4000-8000-0000000000a1','f3000000-0000-4000-8000-0000000000b1')) as members,
         (select string_agg(name, ',' order by id) from public.households where id in ('f3000000-0000-4000-8000-0000000000a1','f3000000-0000-4000-8000-0000000000b1')) as names;
set local role authenticated;
select set_config('request.jwt.claim.sub', 'f3000000-0000-4000-8000-000000000010', true);
do $$ begin
  perform pg_temp.expect((select owner_id from public.ensure_household('B home')) = 'f3000000-0000-4000-8000-000000000010', 'G gets own household');
  perform pg_temp.expect(not public.is_household_member('f3000000-0000-4000-8000-0000000000b1'), 'G not member of B');
end $$;
reset role;
do $$ begin
  perform pg_temp.expect((select members from f3_before) = (select count(*) from public.household_members where household_id in ('f3000000-0000-4000-8000-0000000000a1','f3000000-0000-4000-8000-0000000000b1')), 'A/B memberships unchanged');
  perform pg_temp.expect((select names from f3_before) = (select string_agg(name, ',' order by id) from public.households where id in ('f3000000-0000-4000-8000-0000000000a1','f3000000-0000-4000-8000-0000000000b1')), 'A/B households unchanged');
end $$;

-- No auth.users row and no profile: coded error, nothing written.
set local role authenticated;
select set_config('request.jwt.claim.sub', 'f3000000-0000-4000-8000-0000000000ff', true);
select pg_temp.expect_error('select public.ensure_household()', 'PT404', 'PROFILE_NOT_FOUND');
reset role;

rollback;
\echo 'F3 ensure_household fixture passed'
