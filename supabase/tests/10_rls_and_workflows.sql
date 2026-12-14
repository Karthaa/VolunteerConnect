-- End-to-end permission tests for the core schema.
-- Each block switches to a role and user, then checks what is allowed.

create function public.t_expect_error(p_sql text) returns void language plpgsql as $$
begin
  begin
    execute p_sql;
  exception when others then
    return;
  end;
  raise exception 'Expected an error from: %', p_sql;
end $$;
create function public.t_assert(p_ok boolean, p_msg text) returns void language plpgsql as $$
begin
  if not coalesce(p_ok, false) then raise exception 'Assertion failed: %', p_msg; end if;
end $$;
grant execute on function public.t_expect_error(text), public.t_assert(boolean, text) to anon, authenticated;

\set admin   '''00000000-0000-0000-0000-0000000000a1'''
\set vol1    '''00000000-0000-0000-0000-0000000000b1'''
\set vol2    '''00000000-0000-0000-0000-0000000000b2'''
\set owner   '''00000000-0000-0000-0000-0000000000c1'''
\set other   '''00000000-0000-0000-0000-0000000000c2'''

-- Sign-ups (service context). account_type=admin must not grant admin.
insert into auth.users (id, email, raw_user_meta_data) values
  (:admin, 'admin@example.test', '{"full_name":"Admin","account_type":"admin"}'),
  (:vol1, 'v1@example.test', '{"full_name":"Asha Volunteer"}'),
  (:vol2, 'v2@example.test', '{"full_name":"Ravi Volunteer","is_adult_confirmed":true}'),
  (:owner, 'o@example.test', '{"full_name":"Org Owner","account_type":"organisation"}'),
  (:other, 'x@example.test', '{"full_name":"Other Org","account_type":"organisation"}');
select t_assert((select role from profiles where id = :admin) = 'volunteer', 'admin is never self-assigned');
select t_assert((select role from profiles where id = :owner) = 'organisation', 'organisation account type');
update profiles set role = 'admin' where id = :admin; -- bootstrap from SQL editor
select t_assert((select count(*) from admin_audit_log where action = 'profile.update_access') = 1, 'role change audited');

-- Organisation owner creates an organisation and an opportunity.
select set_config('request.jwt.claim.sub', :owner, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
insert into organisations (slug, name, type, city, state, verification_status, is_demo)
  values ('kochi-reads', 'Kochi Reads', 'ngo', 'Kochi', 'Kerala', 'verified', true);
select t_assert((select verification_status from organisations where slug = 'kochi-reads') = 'pending', 'new orgs start pending');
select t_assert((select is_demo from organisations where slug = 'kochi-reads') = false, 'clients cannot set is_demo');
select t_assert((select member_role from organisation_members m join organisations o on o.id = m.org_id where o.slug = 'kochi-reads') = 'owner', 'creator is owner');
select t_expect_error($$update organisations set verification_status = 'verified' where slug = 'kochi-reads'$$);
insert into opportunities (org_id, slug, title, summary, category, mode, city, state, status, hours_per_session)
  select id, 'weekend-reading-circle', 'Weekend reading circle', 'Read with children aged 8 to 12 at a community library.', 'education', 'in_person', 'Kochi', 'Kerala', 'published', 3
  from organisations where slug = 'kochi-reads';
select t_assert((select status from opportunities where slug = 'weekend-reading-circle') = 'pending_review', 'unverified org cannot publish');
select t_expect_error($$update opportunities set status = 'rejected' where slug = 'weekend-reading-circle'$$);
reset role;

-- Volunteers and the public cannot see unverified organisations.
set role anon;
select set_config('request.jwt.claim.sub', '', false), set_config('request.jwt.claim.role', 'anon', false);
select t_assert((select count(*) from organisations) = 0, 'anon cannot see pending org');
select t_assert((select count(*) from opportunities) = 0, 'anon cannot see pending opportunity');
select t_assert((select count(*) from profiles) = 0, 'anon cannot read profiles');
insert into contact_messages (name, email, topic, message) values ('A visitor', 'visitor@example.test', 'volunteer', 'Hello, how do I start?');
select t_assert((select count(*) from contact_messages) = 0, 'anon cannot read contact messages');
reset role;

-- The other organisation account cannot touch Kochi Reads.
select set_config('request.jwt.claim.sub', :other, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
select t_assert((select count(*) from organisations) = 0, 'other org cannot see pending org');
update organisations set name = 'Hijacked' where slug = 'kochi-reads';
reset role;
select t_assert((select name from organisations where slug = 'kochi-reads') = 'Kochi Reads', 'other org cannot rename');

-- Admin verifies the organisation and publishes the opportunity.
select set_config('request.jwt.claim.sub', :admin, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
update organisations set verification_status = 'verified', verification_note = 'Checked registration and website' where slug = 'kochi-reads';
update opportunities set status = 'published' where slug = 'weekend-reading-circle';
reset role;
select t_assert((select verified_at is not null from organisations where slug = 'kochi-reads'), 'verified_at set');
select t_assert((select published_at is not null from opportunities where slug = 'weekend-reading-circle'), 'published_at set');
select t_assert((select count(*) from notifications where user_id = :owner) = 1, 'owner notified of verification');
select t_assert((select count(*) from admin_audit_log where action = 'organisation.verified') = 1, 'verification audited');

set role anon;
select set_config('request.jwt.claim.sub', '', false), set_config('request.jwt.claim.role', 'anon', false);
select t_assert((select count(*) from organisations) = 1, 'anon sees verified org');
select t_assert((select count(*) from opportunities) = 1, 'anon sees published opportunity');
select t_expect_error($$insert into applications (opportunity_id, volunteer_id) select id, '00000000-0000-0000-0000-0000000000b1' from opportunities$$);
reset role;

-- Volunteer 1 must confirm age, cannot change role, then applies.
select set_config('request.jwt.claim.sub', :vol1, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
select t_expect_error($$insert into applications (opportunity_id, volunteer_id) select id, auth.uid() from opportunities where slug = 'weekend-reading-circle'$$);
select t_expect_error($$update profiles set role = 'admin' where id = auth.uid()$$);
update profiles set is_adult_confirmed = true, city = 'Kochi', state = 'Kerala', causes = '{education}' where id = auth.uid();
select t_expect_error($$insert into applications (opportunity_id, volunteer_id) select id, '00000000-0000-0000-0000-0000000000b2' from opportunities where slug = 'weekend-reading-circle'$$);
insert into applications (opportunity_id, volunteer_id, motivation, status)
  select id, auth.uid(), 'I tutor my cousins every weekend.', 'accepted' from opportunities where slug = 'weekend-reading-circle';
select t_assert((select status from applications where volunteer_id = auth.uid()) = 'applied', 'self-accept on insert is reset');
select t_expect_error($$update applications set status = 'accepted' where volunteer_id = auth.uid()$$);
insert into saved_opportunities (user_id, opportunity_id) select auth.uid(), id from opportunities;
reset role;
select t_assert((select count(*) from notifications where user_id = :owner and title like 'New application%') = 1, 'org notified of application');

-- Volunteer 2 cannot see volunteer 1's data.
select set_config('request.jwt.claim.sub', :vol2, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
select t_assert((select count(*) from applications) = 0, 'vol2 cannot see vol1 application');
select t_assert((select count(*) from profiles) = 1, 'vol2 sees only own profile');
select t_assert((select count(*) from saved_opportunities) = 0, 'vol2 cannot see vol1 saved');
select t_assert((select count(*) from notifications) = 0, 'vol2 sees no notifications');
insert into applications (opportunity_id, volunteer_id) select id, auth.uid() from opportunities where slug = 'weekend-reading-circle';
reset role;

-- Owner reviews applicants and accepts volunteer 1 only.
select set_config('request.jwt.claim.sub', :owner, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
select t_assert((select count(*) from applications) = 2, 'owner sees both applications');
select t_assert((select count(*) from profiles where id <> auth.uid()) = 2, 'owner sees applicant profiles');
select t_expect_error($$update applications set motivation = 'edited' where volunteer_id = '00000000-0000-0000-0000-0000000000b1'$$);
update applications set status = 'accepted', org_note = 'See you Saturday at 10' where volunteer_id = :vol1;
insert into checkin_sessions (opportunity_id, label, closes_at, created_by)
  select id, 'Saturday session', now() + interval '3 hours', auth.uid() from opportunities where slug = 'weekend-reading-circle';
select t_assert((select count(*) from checkin_secrets) = 0, 'secrets are not readable by members');
create temp table t_code as select code from current_checkin_code((select id from checkin_sessions limit 1));
reset role;
grant select on t_code to authenticated;
select t_assert((select count(*) from notifications where user_id = :vol1) = 1, 'vol1 notified of acceptance');

-- Check-in: wrong code fails, right code works, non-accepted volunteer fails.
select set_config('request.jwt.claim.sub', :vol1, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
select t_assert((select count(*) from checkin_sessions) = 0, 'volunteers cannot list sessions');
select t_expect_error($$select check_in((select session_id from participation_records limit 1), '000000')$$);
reset role;
create temp table t_session as select id from checkin_sessions limit 1;
grant select on t_session to authenticated;
select set_config('request.jwt.claim.sub', :vol1, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
select t_expect_error(format($$select check_in(%L, %L)$$, (select id from t_session),
  lpad(((select code from t_code)::int + 1 % 1000000)::text, 6, '0')));
select check_in((select id from t_session), (select code from t_code));
select check_in((select id from t_session), (select code from t_code)); -- idempotent
select t_assert((select count(*) from participation_records) = 1, 'one record per session');
select t_assert((select status from participation_records) = 'checked_in', 'checked in, not verified');
update participation_records set status = 'verified', hours = 10;
select t_assert((select status from participation_records) = 'checked_in', 'volunteer cannot self-verify');
reset role;
select set_config('request.jwt.claim.sub', :vol2, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
select t_expect_error(format($$select check_in(%L, %L)$$, (select id from t_session), (select code from t_code)));
select t_expect_error($$select public.notify('00000000-0000-0000-0000-0000000000b1', 'spam', null, null)$$);
reset role;

-- Owner verifies attendance; certificate becomes publicly verifiable.
select set_config('request.jwt.claim.sub', :owner, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
select t_expect_error($$update participation_records set status = 'verified'$$);
update participation_records set status = 'verified', hours = 3;
select t_assert((select certificate_code is not null from participation_records), 'certificate issued on verification');
select t_expect_error($$update participation_records set hours = 30$$);
select t_expect_error($$insert into participation_records (opportunity_id, org_id, volunteer_id, method)
  select o.id, o.org_id, '00000000-0000-0000-0000-0000000000b2', 'manual' from opportunities o$$);
reset role;
create temp table t_cert as select certificate_code from participation_records;
grant select on t_cert to anon;
set role anon;
select set_config('request.jwt.claim.sub', '', false), set_config('request.jwt.claim.role', 'anon', false);
select t_assert((select volunteer_name from verify_certificate((select certificate_code from t_cert))) = 'Asha Volunteer', 'certificate verifies publicly');
select t_assert((select count(*) from verify_certificate('not-a-code')) = 0, 'bad code returns nothing');
select t_assert((select count(*) from participation_records) = 0, 'anon cannot list records');
select t_assert((select verified_records from platform_stats()) = 1 and (select verified_hours from platform_stats()) = 3, 'stats count verified only');
select t_assert((select opportunity_fill(id) from opportunities) = 1, 'fill counts accepted');
reset role;

-- Other organisation still cannot see applicants or records.
select set_config('request.jwt.claim.sub', :other, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
select t_assert((select count(*) from applications) = 0, 'other org sees no applications');
select t_assert((select count(*) from participation_records) = 0, 'other org sees no records');
update opportunities set title = 'Hijacked title';
reset role;
select t_assert((select title from opportunities) = 'Weekend reading circle', 'other org cannot edit opportunity');

-- Reports and moderation.
select set_config('request.jwt.claim.sub', :vol2, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
insert into reports (target_type, target_id, reason, details, status)
  select 'opportunity', id, 'misleading', 'Testing the report flow', 'resolved' from opportunities;
select t_assert((select status from reports) = 'open', 'reports start open');
update reports set status = 'dismissed';
select t_assert((select status from reports) = 'open', 'reporter cannot resolve');
select t_assert((select count(*) from admin_audit_log) = 0, 'non-admin cannot read audit log');
reset role;
select set_config('request.jwt.claim.sub', :admin, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
update reports set status = 'resolved', resolution_note = 'Checked with the organisation';
select t_assert((select resolved_by = auth.uid() from reports), 'resolver recorded');
select t_assert((select count(*) from admin_audit_log where action = 'report.resolved') = 1, 'report resolution audited');
select t_assert((select count(*) from contact_messages) = 1, 'admin reads contact messages');
reset role;

-- Renaming a verified organisation sends it back to review.
select set_config('request.jwt.claim.sub', :owner, false), set_config('request.jwt.claim.role', 'authenticated', false);
set role authenticated;
update organisations set name = 'Kochi Reads Trust';
select t_assert((select verification_status from organisations) = 'pending', 'rename triggers re-review');
reset role;

\echo 'RLS and workflow tests: OK'
