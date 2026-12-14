-- Volunteer Connect: public listings
--
-- Before organisations join, Volunteer Connect lists genuine volunteer
-- programmes that organisations already advertise on their own websites.
-- Each listing keeps the page it came from and the date it was last checked,
-- and volunteers apply on the organisation's own site. When an organisation
-- joins and claims its profile, an admin clears these fields.

alter table public.organisations
  add column if not exists is_public_listing boolean not null default false;

alter table public.opportunities
  add column if not exists source_url text check (source_url is null or source_url ~* '^https://'),
  add column if not exists apply_url text check (apply_url is null or apply_url ~* '^https://'),
  add column if not exists source_checked_on date;

-- Only admins (or the SQL editor) may mark listings or set outside links, so
-- an organisation account can never point volunteers to an unchecked site.
create or replace function public.guard_listing_fields() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if public.is_service_context() or public.is_admin() then
    return new;
  end if;
  if tg_table_name = 'organisations' then
    if (tg_op = 'INSERT' and new.is_public_listing)
       or (tg_op = 'UPDATE' and new.is_public_listing is distinct from old.is_public_listing) then
      raise exception 'Only administrators can manage public listings' using errcode = '42501';
    end if;
  else
    if (tg_op = 'INSERT' and (new.source_url is not null or new.apply_url is not null or new.source_checked_on is not null))
       or (tg_op = 'UPDATE' and (new.source_url is distinct from old.source_url
                                 or new.apply_url is distinct from old.apply_url
                                 or new.source_checked_on is distinct from old.source_checked_on)) then
      raise exception 'Only administrators can manage public listings' using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists organisations_listing_guard on public.organisations;
create trigger organisations_listing_guard before insert or update on public.organisations
  for each row execute function public.guard_listing_fields();
drop trigger if exists opportunities_listing_guard on public.opportunities;
create trigger opportunities_listing_guard before insert or update on public.opportunities
  for each row execute function public.guard_listing_fields();

-- Public listings are not organisations that have joined, so they are left
-- out of the "organisations on the platform" count.
create or replace function public.platform_stats()
returns table (verified_organisations bigint, published_opportunities bigint, verified_records bigint, verified_hours numeric)
language sql stable security definer set search_path = '' as $$
  select
    (select count(*) from public.organisations where verification_status = 'verified' and not is_demo and not is_public_listing),
    (select count(*) from public.opportunities o where o.status = 'published' and not o.is_demo and public.org_is_verified(o.org_id)),
    (select count(*) from public.participation_records r join public.opportunities o on o.id = r.opportunity_id where r.status = 'verified' and not o.is_demo),
    (select coalesce(sum(r.hours), 0) from public.participation_records r join public.opportunities o on o.id = r.opportunity_id where r.status = 'verified' and not o.is_demo);
$$;
grant execute on function public.platform_stats() to anon, authenticated;

-- Make the Data API grants explicit so the schema works the same on any
-- project. Row level security still decides which rows anyone can see.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;
