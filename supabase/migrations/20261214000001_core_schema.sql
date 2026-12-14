-- Volunteer Connect: core schema, row level security and workflow functions.
-- Target: Supabase (PostgreSQL 15+). Every table has RLS enabled. Privileged
-- transitions (verification, moderation, attendance) are enforced in the
-- database, not only in the UI, so a modified client cannot bypass them.

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type public.app_role as enum ('volunteer', 'organisation', 'admin');
create type public.org_type as enum (
  'ngo', 'community_group', 'educational_institution', 'social_enterprise',
  'csr_initiative', 'government_programme', 'other'
);
create type public.verification_status as enum ('pending', 'verified', 'rejected', 'suspended');
create type public.opportunity_status as enum ('draft', 'pending_review', 'published', 'closed', 'rejected');
create type public.opportunity_mode as enum ('in_person', 'remote', 'hybrid');
create type public.application_status as enum ('applied', 'shortlisted', 'accepted', 'declined', 'withdrawn');
create type public.participation_status as enum ('checked_in', 'verified', 'rejected');
create type public.participation_method as enum ('qr_code', 'manual');
create type public.report_status as enum ('open', 'reviewing', 'resolved', 'dismissed');
create type public.report_target as enum ('opportunity', 'organisation', 'user');

-- Categories are kept as text with a check so new ones need only a migration
-- of the constraint, not an enum rewrite.
create or replace function public.valid_category(c text) returns boolean
language sql immutable set search_path = '' as $$
  select c = any (array[
    'education', 'environment', 'health', 'disaster_relief', 'animal_welfare',
    'rural_development', 'women_child_welfare', 'digital_literacy',
    'community_development', 'other'
  ]);
$$;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.app_role not null default 'volunteer',
  full_name text not null default '' check (char_length(full_name) <= 120),
  headline text check (char_length(headline) <= 160),
  bio text check (char_length(bio) <= 2000),
  city text check (char_length(city) <= 80),
  state text check (char_length(state) <= 80),
  skills text[] not null default '{}' check (cardinality(skills) <= 30),
  causes text[] not null default '{}' check (cardinality(causes) <= 10),
  availability text check (availability in ('weekdays', 'weekends', 'evenings', 'flexible')),
  remote_ok boolean not null default true,
  is_adult_confirmed boolean not null default false,
  is_suspended boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organisations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 80),
  name text not null check (char_length(name) between 2 and 160),
  type public.org_type not null default 'ngo',
  tagline text check (char_length(tagline) <= 200),
  description text check (char_length(description) <= 5000),
  website text check (website is null or website ~* '^https?://'),
  contact_email text check (contact_email is null or contact_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  city text check (char_length(city) <= 80),
  state text check (char_length(state) <= 80),
  causes text[] not null default '{}',
  founded_year int check (founded_year between 1800 and 2100),
  -- Optional identifiers the admin can check against public registries
  -- (for example an NGO Darpan unique ID). Never displayed publicly.
  registration_reference text check (char_length(registration_reference) <= 120),
  logo_path text,
  verification_status public.verification_status not null default 'pending',
  verification_note text check (char_length(verification_note) <= 2000),
  verified_at timestamptz,
  is_demo boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organisation_members (
  org_id uuid not null references public.organisations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  member_role text not null default 'coordinator' check (member_role in ('owner', 'coordinator')),
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);

create table public.opportunities (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organisations (id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 120),
  title text not null check (char_length(title) between 4 and 140),
  summary text not null check (char_length(summary) between 10 and 300),
  description text not null default '' check (char_length(description) <= 8000),
  category text not null check (public.valid_category(category)),
  mode public.opportunity_mode not null default 'in_person',
  city text check (char_length(city) <= 80),
  state text check (char_length(state) <= 80),
  address text check (char_length(address) <= 300),
  starts_at timestamptz,
  ends_at timestamptz,
  commitment text check (char_length(commitment) <= 160),
  hours_per_session numeric(5, 2) check (hours_per_session > 0 and hours_per_session <= 24),
  volunteers_needed int check (volunteers_needed between 1 and 10000),
  skills text[] not null default '{}' check (cardinality(skills) <= 20),
  requirements text check (char_length(requirements) <= 2000),
  min_age int not null default 18 check (min_age between 18 and 100),
  status public.opportunity_status not null default 'draft',
  moderation_note text check (char_length(moderation_note) <= 2000),
  published_at timestamptz,
  is_demo boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at is null or starts_at is null or ends_at >= starts_at),
  check (mode = 'remote' or state is not null)
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  volunteer_id uuid not null references public.profiles (id) on delete cascade,
  motivation text check (char_length(motivation) <= 2000),
  status public.application_status not null default 'applied',
  org_note text check (char_length(org_note) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (opportunity_id, volunteer_id)
);

create table public.saved_opportunities (
  user_id uuid not null references public.profiles (id) on delete cascade,
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, opportunity_id)
);

-- A check-in session is a time window during which accepted volunteers can
-- record attendance with a rotating code shown by the organisation.
create table public.checkin_sessions (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  label text check (char_length(label) <= 120),
  opens_at timestamptz not null default now(),
  closes_at timestamptz not null,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  check (closes_at > opens_at and closes_at <= opens_at + interval '24 hours')
);

-- Secrets live in their own table with RLS enabled and no policies: only the
-- security definer functions below can read them.
create table public.checkin_secrets (
  session_id uuid primary key references public.checkin_sessions (id) on delete cascade,
  secret bytea not null default extensions.gen_random_bytes(32)
);

create table public.participation_records (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  org_id uuid not null references public.organisations (id) on delete cascade,
  volunteer_id uuid not null references public.profiles (id) on delete cascade,
  application_id uuid references public.applications (id) on delete set null,
  session_id uuid references public.checkin_sessions (id) on delete set null,
  method public.participation_method not null,
  checked_in_at timestamptz not null default now(),
  hours numeric(6, 2) check (hours > 0 and hours <= 24),
  status public.participation_status not null default 'checked_in',
  org_note text check (char_length(org_note) <= 1000),
  verified_by uuid references public.profiles (id) on delete set null,
  verified_at timestamptz,
  certificate_code text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'verified' or (hours is not null and verified_at is not null and certificate_code is not null))
);
create unique index participation_one_per_session
  on public.participation_records (session_id, volunteer_id) where session_id is not null;

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles (id) on delete set null,
  target_type public.report_target not null,
  target_id uuid not null,
  reason text not null check (reason in ('misleading', 'unsafe', 'fees_requested', 'spam', 'harassment', 'impersonation', 'other')),
  details text check (char_length(details) <= 2000),
  status public.report_status not null default 'open',
  resolution_note text check (char_length(resolution_note) <= 2000),
  resolved_by uuid references public.profiles (id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null check (char_length(title) <= 200),
  body text check (char_length(body) <= 1000),
  link text check (link is null or link ~ '^/'),
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  topic text not null check (topic in ('volunteer', 'organisation', 'partnership', 'press', 'other')),
  message text not null check (char_length(message) between 10 and 4000),
  created_at timestamptz not null default now()
);

create table public.admin_audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null,
  target_type text not null,
  target_id uuid,
  details jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- Indexes for the common queries
create index on public.organisation_members (user_id);
create index on public.opportunities (org_id);
create index on public.opportunities (status, starts_at);
create index on public.opportunities (category);
create index on public.opportunities (state, city);
create index on public.applications (volunteer_id);
create index on public.applications (opportunity_id, status);
create index on public.participation_records (volunteer_id, status);
create index on public.participation_records (org_id, status);
create index on public.checkin_sessions (opportunity_id);
create index on public.notifications (user_id, read_at);
create index on public.reports (status, created_at);

-- ---------------------------------------------------------------------------
-- Helper functions (security definer so policies can call them without
-- recursive RLS evaluation). search_path is pinned to avoid hijacking.
-- ---------------------------------------------------------------------------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin' and not is_suspended
  );
$$;

create or replace function public.is_org_member(p_org uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.organisation_members m
    join public.profiles p on p.id = m.user_id
    where m.org_id = p_org and m.user_id = auth.uid() and not p.is_suspended
  );
$$;

create or replace function public.org_is_verified(p_org uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.organisations where id = p_org and verification_status = 'verified');
$$;

create or replace function public.opportunity_org(p_opp uuid) returns uuid
language sql stable security definer set search_path = '' as $$
  select org_id from public.opportunities where id = p_opp;
$$;

create or replace function public.opportunity_is_public(p_opp uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.opportunities o
    join public.organisations g on g.id = o.org_id
    where o.id = p_opp and o.status in ('published', 'closed') and g.verification_status = 'verified'
  );
$$;

create or replace function public.notify(p_user uuid, p_title text, p_body text, p_link text)
returns void language sql security definer set search_path = '' as $$
  insert into public.notifications (user_id, title, body, link) values (p_user, p_title, p_body, p_link);
$$;
revoke execute on function public.notify(uuid, text, text, text) from public, anon, authenticated;

create or replace function public.audit(p_action text, p_type text, p_id uuid, p_details jsonb default '{}')
returns void language sql security definer set search_path = '' as $$
  insert into public.admin_audit_log (actor_id, action, target_type, target_id, details)
  values (auth.uid(), p_action, p_type, p_id, coalesce(p_details, '{}'));
$$;
revoke execute on function public.audit(text, text, uuid, jsonb) from public, anon, authenticated;

-- True when the statement runs without an end-user JWT: the SQL editor,
-- migrations, or a server using the service role key.
create or replace function public.is_service_context() returns boolean
language sql stable set search_path = '' as $$
  select auth.uid() is null and coalesce(auth.role(), 'service_role') not in ('anon', 'authenticated');
$$;

-- ---------------------------------------------------------------------------
-- Triggers: timestamps, signup, and guarded state transitions
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
create trigger organisations_touch before update on public.organisations for each row execute function public.touch_updated_at();
create trigger opportunities_touch before update on public.opportunities for each row execute function public.touch_updated_at();
create trigger applications_touch before update on public.applications for each row execute function public.touch_updated_at();
create trigger participation_touch before update on public.participation_records for each row execute function public.touch_updated_at();

-- New auth user -> profile. The account type from sign-up metadata can only
-- be volunteer or organisation; admin is never self-assigned.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_role public.app_role := 'volunteer';
begin
  if new.raw_user_meta_data ->> 'account_type' = 'organisation' then
    v_role := 'organisation';
  end if;
  insert into public.profiles (id, role, full_name, is_adult_confirmed)
  values (
    new.id,
    v_role,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120),
    coalesce((new.raw_user_meta_data ->> 'is_adult_confirmed')::boolean, false)
  );
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.guard_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if public.is_service_context() or public.is_admin() then
    if new.role is distinct from old.role or new.is_suspended is distinct from old.is_suspended then
      perform public.audit('profile.update_access', 'user', new.id,
        jsonb_build_object('role', new.role, 'is_suspended', new.is_suspended));
    end if;
    return new;
  end if;
  if new.role is distinct from old.role then
    raise exception 'Changing account role is not allowed' using errcode = '42501';
  end if;
  if new.is_suspended is distinct from old.is_suspended then
    raise exception 'Changing suspension is not allowed' using errcode = '42501';
  end if;
  return new;
end;
$$;
create trigger profiles_guard before update on public.profiles for each row execute function public.guard_profile();

-- Organisations: new ones always start pending; only admins change
-- verification fields. The creator becomes the owner.
create or replace function public.guard_organisation() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    if not public.is_service_context() then
      new.verification_status := 'pending';
      new.verification_note := null;
      new.verified_at := null;
      new.is_demo := false;
      new.created_by := auth.uid();
    end if;
    return new;
  end if;

  if public.is_service_context() or public.is_admin() then
    if new.verification_status is distinct from old.verification_status then
      new.verified_at := case when new.verification_status = 'verified' then now() else null end;
      perform public.audit('organisation.' || new.verification_status::text, 'organisation', new.id,
        jsonb_build_object('note', new.verification_note));
    end if;
    return new;
  end if;

  if new.verification_status is distinct from old.verification_status
     or new.verification_note is distinct from old.verification_note
     or new.verified_at is distinct from old.verified_at
     or new.is_demo is distinct from old.is_demo
     or new.created_by is distinct from old.created_by then
    raise exception 'Only administrators can change verification fields' using errcode = '42501';
  end if;
  -- Changing the legal identity of a verified organisation sends it back for review.
  if old.verification_status = 'verified'
     and (new.name is distinct from old.name or new.registration_reference is distinct from old.registration_reference) then
    new.verification_status := 'pending';
    new.verified_at := null;
  end if;
  return new;
end;
$$;
create trigger organisations_guard before insert or update on public.organisations
  for each row execute function public.guard_organisation();

create or replace function public.after_organisation_change() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  m record;
begin
  if tg_op = 'INSERT' then
    if new.created_by is not null then
      insert into public.organisation_members (org_id, user_id, member_role)
      values (new.id, new.created_by, 'owner') on conflict do nothing;
    end if;
    return new;
  end if;
  if new.verification_status is distinct from old.verification_status then
    for m in select user_id from public.organisation_members where org_id = new.id loop
      perform public.notify(m.user_id,
        case new.verification_status
          when 'verified' then new.name || ' is now verified'
          when 'rejected' then new.name || ' was not verified'
          when 'suspended' then new.name || ' has been suspended'
          else new.name || ' is back in review' end,
        new.verification_note, '/org');
    end loop;
  end if;
  return new;
end;
$$;
create trigger organisations_after after insert or update on public.organisations
  for each row execute function public.after_organisation_change();

-- Opportunities: organisations publish directly only once verified;
-- rejection is an admin action.
create or replace function public.guard_opportunity() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_admin boolean := public.is_service_context() or public.is_admin();
begin
  if tg_op = 'INSERT' then
    if not public.is_service_context() then
      new.created_by := auth.uid();
      new.is_demo := false;
      new.moderation_note := null;
    end if;
  elsif not v_admin then
    if new.org_id is distinct from old.org_id or new.is_demo is distinct from old.is_demo
       or new.moderation_note is distinct from old.moderation_note then
      raise exception 'Not allowed to change these fields' using errcode = '42501';
    end if;
    if old.status = 'rejected' and new.status is distinct from old.status and new.status <> 'draft' then
      raise exception 'A rejected opportunity must be edited as a draft first' using errcode = '42501';
    end if;
  end if;

  if new.status = 'rejected' and not v_admin
     and (tg_op = 'INSERT' or old.status is distinct from 'rejected') then
    raise exception 'Only administrators can reject opportunities' using errcode = '42501';
  end if;
  if new.status = 'published' and (tg_op = 'INSERT' or old.status is distinct from 'published') then
    if not v_admin and not public.org_is_verified(new.org_id) then
      -- Unverified organisations queue for review instead of publishing.
      new.status := 'pending_review';
    else
      new.published_at := coalesce(new.published_at, now());
    end if;
  end if;
  if tg_op = 'UPDATE' and v_admin and new.status is distinct from old.status
     and new.status in ('rejected', 'published') and not public.is_org_member(new.org_id) then
    perform public.audit('opportunity.' || new.status::text, 'opportunity', new.id,
      jsonb_build_object('note', new.moderation_note));
  end if;
  return new;
end;
$$;
create trigger opportunities_guard before insert or update on public.opportunities
  for each row execute function public.guard_opportunity();

-- Applications: volunteers apply and withdraw; organisations decide.
create or replace function public.guard_application() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_org uuid := public.opportunity_org(new.opportunity_id);
  v_is_member boolean := public.is_org_member(v_org);
begin
  if public.is_service_context() then return new; end if;
  if tg_op = 'INSERT' then
    if new.volunteer_id <> auth.uid() then
      raise exception 'You can only apply for yourself' using errcode = '42501';
    end if;
    if not exists (select 1 from public.opportunities where id = new.opportunity_id and status = 'published')
       or not public.org_is_verified(v_org) then
      raise exception 'This opportunity is not accepting applications' using errcode = '42501';
    end if;
    if not exists (select 1 from public.profiles where id = auth.uid() and is_adult_confirmed and not is_suspended) then
      raise exception 'Please confirm you are 18 or older in your profile before applying' using errcode = '42501';
    end if;
    new.status := 'applied';
    new.org_note := null;
    return new;
  end if;

  if new.opportunity_id is distinct from old.opportunity_id or new.volunteer_id is distinct from old.volunteer_id then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  if old.volunteer_id = auth.uid() and not v_is_member then
    if new.org_note is distinct from old.org_note then
      raise exception 'Not allowed' using errcode = '42501';
    end if;
    if new.status is distinct from old.status and new.status <> 'withdrawn' then
      raise exception 'Volunteers can only withdraw an application' using errcode = '42501';
    end if;
    return new;
  end if;
  if v_is_member or public.is_admin() then
    if new.motivation is distinct from old.motivation then
      raise exception 'Not allowed' using errcode = '42501';
    end if;
    if new.status = 'withdrawn' and old.status <> 'withdrawn' then
      raise exception 'Only the volunteer can withdraw' using errcode = '42501';
    end if;
    if old.status = 'withdrawn' and new.status <> 'withdrawn' then
      raise exception 'This application was withdrawn' using errcode = '42501';
    end if;
    return new;
  end if;
  raise exception 'Not allowed' using errcode = '42501';
end;
$$;
create trigger applications_guard before insert or update on public.applications
  for each row execute function public.guard_application();

create or replace function public.after_application_change() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_title text;
  v_slug text;
  v_org uuid;
  m record;
begin
  select title, slug, org_id into v_title, v_slug, v_org from public.opportunities where id = new.opportunity_id;
  if tg_op = 'INSERT' then
    for m in select user_id from public.organisation_members where org_id = v_org loop
      perform public.notify(m.user_id, 'New application: ' || v_title, null, '/org/applications');
    end loop;
  elsif new.status is distinct from old.status and new.status in ('shortlisted', 'accepted', 'declined') then
    perform public.notify(new.volunteer_id,
      'Your application for ' || v_title || ' was ' || new.status::text,
      new.org_note, '/dashboard/applications');
  end if;
  return new;
end;
$$;
create trigger applications_after after insert or update on public.applications
  for each row execute function public.after_application_change();

-- Participation records: only organisation members (or admins) can verify,
-- and verification issues a certificate code.
-- Runs as the caller (not security definer): when it fires inside check_in(),
-- current_user is the function owner, which marks a trusted code path.
create or replace function public.guard_participation() returns trigger
language plpgsql set search_path = '' as $$
begin
  if public.is_service_context() or current_user not in ('anon', 'authenticated') then
    if new.status = 'verified' and new.certificate_code is null then
      new.certificate_code := upper(encode(extensions.gen_random_bytes(6), 'hex'));
      new.verified_at := coalesce(new.verified_at, now());
    end if;
    return new;
  end if;
  if not (public.is_org_member(new.org_id) or public.is_admin()) then
    raise exception 'Only the organisation can update attendance' using errcode = '42501';
  end if;
  if tg_op = 'INSERT' then
    -- Manual entries by an organisation require an accepted application.
    if new.org_id <> public.opportunity_org(new.opportunity_id) or not exists (
      select 1 from public.applications a
      where a.opportunity_id = new.opportunity_id and a.volunteer_id = new.volunteer_id and a.status = 'accepted'
    ) then
      raise exception 'Attendance can only be recorded for accepted volunteers' using errcode = '42501';
    end if;
    new.method := 'manual';
    new.session_id := null;
    new.certificate_code := null;
    if new.status = 'verified' then new.status := 'checked_in'; end if;
    return new;
  end if;
  if new.volunteer_id is distinct from old.volunteer_id or new.opportunity_id is distinct from old.opportunity_id
     or new.org_id is distinct from old.org_id or new.method is distinct from old.method
     or new.checked_in_at is distinct from old.checked_in_at
     or new.certificate_code is distinct from old.certificate_code and old.certificate_code is not null then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  if old.status = 'verified' and new.status = 'verified' and new.hours is distinct from old.hours then
    raise exception 'Hours on a verified record cannot be changed; reject and re-record instead' using errcode = '42501';
  end if;
  if new.status = 'verified' and old.status <> 'verified' then
    if new.hours is null then
      raise exception 'Enter the hours contributed before verifying' using errcode = '23514';
    end if;
    new.verified_by := auth.uid();
    new.verified_at := now();
    new.certificate_code := coalesce(old.certificate_code, upper(encode(extensions.gen_random_bytes(6), 'hex')));
  elsif new.status <> 'verified' then
    new.verified_by := null;
    new.verified_at := null;
    -- A revoked record keeps its code so the verify page can say it was revoked.
  end if;
  return new;
end;
$$;
create trigger participation_guard before insert or update on public.participation_records
  for each row execute function public.guard_participation();

create or replace function public.after_participation_change() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_title text;
begin
  if tg_op = 'UPDATE' and new.status is distinct from old.status and new.status in ('verified', 'rejected') then
    select title into v_title from public.opportunities where id = new.opportunity_id;
    perform public.notify(new.volunteer_id,
      case when new.status = 'verified' then 'Your participation in ' || v_title || ' was verified'
           else 'Your attendance record for ' || v_title || ' was not confirmed' end,
      new.org_note, '/dashboard/history');
  end if;
  return new;
end;
$$;
create trigger participation_after after update on public.participation_records
  for each row execute function public.after_participation_change();

create or replace function public.guard_report() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    if not public.is_service_context() then
      new.reporter_id := auth.uid();
      new.status := 'open';
      new.resolution_note := null;
      new.resolved_by := null;
      new.resolved_at := null;
    end if;
    return new;
  end if;
  if new.status is distinct from old.status and new.status in ('resolved', 'dismissed') then
    new.resolved_by := auth.uid();
    new.resolved_at := now();
  end if;
  perform public.audit('report.' || new.status::text, 'report', new.id, jsonb_build_object('note', new.resolution_note));
  return new;
end;
$$;
create trigger reports_guard before insert or update on public.reports
  for each row execute function public.guard_report();

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.organisations enable row level security;
alter table public.organisation_members enable row level security;
alter table public.opportunities enable row level security;
alter table public.applications enable row level security;
alter table public.saved_opportunities enable row level security;
alter table public.checkin_sessions enable row level security;
alter table public.checkin_secrets enable row level security;
alter table public.participation_records enable row level security;
alter table public.reports enable row level security;
alter table public.notifications enable row level security;
alter table public.contact_messages enable row level security;
alter table public.admin_audit_log enable row level security;

-- profiles
create policy "profiles: read own" on public.profiles for select to authenticated
  using (id = (select auth.uid()));
create policy "profiles: admins read all" on public.profiles for select to authenticated
  using ((select public.is_admin()));
create policy "profiles: organisations read their applicants" on public.profiles for select to authenticated
  using (exists (
    select 1 from public.applications a
    join public.opportunities o on o.id = a.opportunity_id
    where a.volunteer_id = profiles.id and public.is_org_member(o.org_id)
  ));
create policy "profiles: update own" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "profiles: admins update" on public.profiles for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- organisations
create policy "organisations: public read verified" on public.organisations for select to anon, authenticated
  using (verification_status = 'verified');
create policy "organisations: members read own" on public.organisations for select to authenticated
  using (public.is_org_member(id));
create policy "organisations: admins read all" on public.organisations for select to authenticated
  using ((select public.is_admin()));
create policy "organisations: organisation accounts create" on public.organisations for insert to authenticated
  with check (exists (
    select 1 from public.profiles where id = (select auth.uid()) and role in ('organisation', 'admin') and not is_suspended
  ));
create policy "organisations: members update" on public.organisations for update to authenticated
  using (public.is_org_member(id)) with check (public.is_org_member(id));
create policy "organisations: admins update" on public.organisations for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- organisation_members
create policy "members: read own org" on public.organisation_members for select to authenticated
  using (user_id = (select auth.uid()) or public.is_org_member(org_id) or (select public.is_admin()));

-- opportunities
create policy "opportunities: public read published" on public.opportunities for select to anon, authenticated
  using (status in ('published', 'closed') and public.org_is_verified(org_id));
create policy "opportunities: members read own" on public.opportunities for select to authenticated
  using (public.is_org_member(org_id));
create policy "opportunities: applicants read applied" on public.opportunities for select to authenticated
  using (exists (select 1 from public.applications a where a.opportunity_id = opportunities.id and a.volunteer_id = (select auth.uid())));
create policy "opportunities: admins read all" on public.opportunities for select to authenticated
  using ((select public.is_admin()));
create policy "opportunities: members create" on public.opportunities for insert to authenticated
  with check (public.is_org_member(org_id) and status in ('draft', 'pending_review', 'published'));
create policy "opportunities: members update" on public.opportunities for update to authenticated
  using (public.is_org_member(org_id)) with check (public.is_org_member(org_id));
create policy "opportunities: admins update" on public.opportunities for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "opportunities: members delete drafts" on public.opportunities for delete to authenticated
  using (public.is_org_member(org_id) and status = 'draft');

-- applications
create policy "applications: volunteer reads own" on public.applications for select to authenticated
  using (volunteer_id = (select auth.uid()));
create policy "applications: org reads own" on public.applications for select to authenticated
  using (public.is_org_member(public.opportunity_org(opportunity_id)));
create policy "applications: admins read" on public.applications for select to authenticated
  using ((select public.is_admin()));
create policy "applications: volunteer applies" on public.applications for insert to authenticated
  with check (volunteer_id = (select auth.uid()));
create policy "applications: volunteer updates own" on public.applications for update to authenticated
  using (volunteer_id = (select auth.uid())) with check (volunteer_id = (select auth.uid()));
create policy "applications: org updates" on public.applications for update to authenticated
  using (public.is_org_member(public.opportunity_org(opportunity_id)))
  with check (public.is_org_member(public.opportunity_org(opportunity_id)));

-- saved
create policy "saved: own" on public.saved_opportunities for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- check-in sessions (secrets have no policies at all)
create policy "checkin: org members read" on public.checkin_sessions for select to authenticated
  using (public.is_org_member(public.opportunity_org(opportunity_id)) or (select public.is_admin()));
create policy "checkin: org members create" on public.checkin_sessions for insert to authenticated
  with check (public.is_org_member(public.opportunity_org(opportunity_id)) and created_by = (select auth.uid()));
create policy "checkin: org members close" on public.checkin_sessions for update to authenticated
  using (public.is_org_member(public.opportunity_org(opportunity_id)))
  with check (public.is_org_member(public.opportunity_org(opportunity_id)));

-- participation records
create policy "participation: volunteer reads own" on public.participation_records for select to authenticated
  using (volunteer_id = (select auth.uid()));
create policy "participation: org reads own" on public.participation_records for select to authenticated
  using (public.is_org_member(org_id) or (select public.is_admin()));
create policy "participation: org records manually" on public.participation_records for insert to authenticated
  with check (public.is_org_member(org_id));
create policy "participation: org updates" on public.participation_records for update to authenticated
  using (public.is_org_member(org_id) or (select public.is_admin()))
  with check (public.is_org_member(org_id) or (select public.is_admin()));

-- reports
create policy "reports: create" on public.reports for insert to authenticated
  with check (reporter_id = (select auth.uid()));
create policy "reports: read own" on public.reports for select to authenticated
  using (reporter_id = (select auth.uid()) or (select public.is_admin()));
create policy "reports: admins update" on public.reports for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- notifications
create policy "notifications: read own" on public.notifications for select to authenticated
  using (user_id = (select auth.uid()));
create policy "notifications: mark own read" on public.notifications for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- contact messages: anyone may write, only admins read
create policy "contact: anyone submits" on public.contact_messages for insert to anon, authenticated
  with check (true);
create policy "contact: admins read" on public.contact_messages for select to authenticated
  using ((select public.is_admin()));

-- audit log: admins read, nobody writes directly
create policy "audit: admins read" on public.admin_audit_log for select to authenticated
  using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- RPC: check-in codes
-- The code is a 6-digit HMAC of the session secret and the current minute,
-- in the spirit of TOTP. A photo of the screen stops working within about
-- two minutes, and the volunteer must already be accepted for the role.
-- ---------------------------------------------------------------------------
create or replace function public.checkin_code_at(p_secret bytea, p_step bigint) returns text
language sql immutable set search_path = '' as $$
  select lpad(((('x' || substr(encode(extensions.hmac(p_step::text::bytea, p_secret, 'sha256'), 'hex'), 1, 8))::bit(32)::bigint)
           % 1000000)::text, 6, '0');
$$;
revoke execute on function public.checkin_code_at(bytea, bigint) from public, anon, authenticated;

create or replace function public.current_checkin_code(p_session uuid)
returns table (code text, seconds_remaining int, closes_at timestamptz)
language plpgsql security definer set search_path = '' as $$
declare
  v_session public.checkin_sessions;
  v_secret bytea;
  v_epoch bigint := floor(extract(epoch from now()));
begin
  select * into v_session from public.checkin_sessions where id = p_session;
  if not found or not public.is_org_member(public.opportunity_org(v_session.opportunity_id)) then
    raise exception 'Not allowed' using errcode = '42501';
  end if;
  if now() < v_session.opens_at or now() > v_session.closes_at then
    raise exception 'This check-in session is not open' using errcode = 'P0001';
  end if;
  select secret into v_secret from public.checkin_secrets where session_id = p_session;
  return query select public.checkin_code_at(v_secret, v_epoch / 60), (60 - (v_epoch % 60))::int, v_session.closes_at;
end;
$$;
grant execute on function public.current_checkin_code(uuid) to authenticated;

create or replace function public.check_in(p_session uuid, p_code text)
returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  v_session public.checkin_sessions;
  v_secret bytea;
  v_step bigint := floor(extract(epoch from now()))::bigint / 60;
  v_app public.applications;
  v_org uuid;
  v_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Please sign in to check in' using errcode = '42501';
  end if;
  select * into v_session from public.checkin_sessions where id = p_session;
  if not found or now() < v_session.opens_at or now() > v_session.closes_at then
    raise exception 'This check-in session is not open' using errcode = 'P0001';
  end if;
  select secret into v_secret from public.checkin_secrets where session_id = p_session;
  if p_code is null or p_code !~ '^[0-9]{6}$' or not (
       p_code = public.checkin_code_at(v_secret, v_step)
    or p_code = public.checkin_code_at(v_secret, v_step - 1)) then
    raise exception 'That code is not valid or has expired. Ask the organiser for the current code.' using errcode = 'P0001';
  end if;
  select * into v_app from public.applications
    where opportunity_id = v_session.opportunity_id and volunteer_id = auth.uid() and status = 'accepted';
  if not found then
    raise exception 'Only volunteers accepted for this opportunity can check in' using errcode = '42501';
  end if;
  v_org := public.opportunity_org(v_session.opportunity_id);
  insert into public.participation_records (opportunity_id, org_id, volunteer_id, application_id, session_id, method)
  values (v_session.opportunity_id, v_org, auth.uid(), v_app.id, p_session, 'qr_code')
  on conflict (session_id, volunteer_id) where session_id is not null do update set updated_at = now()
  returning id into v_id;
  return v_id;
end;
$$;
grant execute on function public.check_in(uuid, text) to authenticated;

-- New sessions get a secret automatically.
create or replace function public.after_checkin_session() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.checkin_secrets (session_id) values (new.id);
  return new;
end;
$$;
create trigger checkin_sessions_after after insert on public.checkin_sessions
  for each row execute function public.after_checkin_session();

-- ---------------------------------------------------------------------------
-- RPC: public certificate verification. Returns only what a certificate shows.
-- ---------------------------------------------------------------------------
create or replace function public.verify_certificate(p_code text)
returns table (
  volunteer_name text, opportunity_title text, organisation_name text, organisation_slug text,
  hours numeric, participated_on date, verified_at timestamptz, status public.participation_status,
  method public.participation_method, is_demo boolean
)
language sql stable security definer set search_path = '' as $$
  select p.full_name, o.title, g.name, g.slug, r.hours, (r.checked_in_at at time zone 'Asia/Kolkata')::date,
         r.verified_at, r.status, r.method, (o.is_demo or g.is_demo)
  from public.participation_records r
  join public.profiles p on p.id = r.volunteer_id
  join public.opportunities o on o.id = r.opportunity_id
  join public.organisations g on g.id = r.org_id
  where r.certificate_code = upper(trim(p_code)) and p_code ~* '^[0-9a-f]{12}$';
$$;
grant execute on function public.verify_certificate(text) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- RPC: live platform counts for the Impact page. Only verified records count.
-- ---------------------------------------------------------------------------
create or replace function public.platform_stats()
returns table (verified_organisations bigint, published_opportunities bigint, verified_records bigint, verified_hours numeric)
language sql stable security definer set search_path = '' as $$
  select
    (select count(*) from public.organisations where verification_status = 'verified' and not is_demo),
    (select count(*) from public.opportunities o where o.status = 'published' and not o.is_demo and public.org_is_verified(o.org_id)),
    (select count(*) from public.participation_records r join public.opportunities o on o.id = r.opportunity_id where r.status = 'verified' and not o.is_demo),
    (select coalesce(sum(r.hours), 0) from public.participation_records r join public.opportunities o on o.id = r.opportunity_id where r.status = 'verified' and not o.is_demo);
$$;
grant execute on function public.platform_stats() to anon, authenticated;

-- Public counts per opportunity (accepted volunteers), without exposing who applied.
create or replace function public.opportunity_fill(p_opp uuid) returns bigint
language sql stable security definer set search_path = '' as $$
  select count(*) from public.applications
  where opportunity_id = p_opp and status = 'accepted' and public.opportunity_is_public(p_opp);
$$;
grant execute on function public.opportunity_fill(uuid) to anon, authenticated;

-- Lock down default function execution for helpers that should not be RPCs.
revoke execute on function public.touch_updated_at() from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
