-- F3 populated upgrade seed: loaded immediately before the F3 migration on a disposable replay.
-- A: owns an orphan household (failed membership POST). B: owner with membership.
-- C: member of B's household who also owns an orphan household (must NOT be backfilled).
\set ON_ERROR_STOP on
insert into auth.users (id, email) values
  ('f3000000-0000-4000-8000-00000000000a', 'a@f3.test'),
  ('f3000000-0000-4000-8000-00000000000b', 'b@f3.test'),
  ('f3000000-0000-4000-8000-00000000000c', 'c@f3.test');
insert into public.households (id, owner_id, name) values
  ('f3000000-0000-4000-8000-0000000000a1', 'f3000000-0000-4000-8000-00000000000a', 'A orphan'),
  ('f3000000-0000-4000-8000-0000000000b1', 'f3000000-0000-4000-8000-00000000000b', 'B home'),
  ('f3000000-0000-4000-8000-0000000000c1', 'f3000000-0000-4000-8000-00000000000c', 'C orphan');
insert into public.household_members (household_id, user_id, role) values
  ('f3000000-0000-4000-8000-0000000000b1', 'f3000000-0000-4000-8000-00000000000b', 'owner'),
  ('f3000000-0000-4000-8000-0000000000b1', 'f3000000-0000-4000-8000-00000000000c', 'member');
