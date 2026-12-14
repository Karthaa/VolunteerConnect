-- Storage for organisation logos. Public read; writes limited to members of
-- the organisation whose id is the first folder of the object path, e.g.
-- org-logos/<org_id>/logo.webp. Size and type are enforced by the bucket.
do $$
begin
  if not exists (select 1 from information_schema.schemata where schema_name = 'storage') then
    raise notice 'storage schema not found (plain PostgreSQL test run); skipping storage setup';
    return;
  end if;

  insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('org-logos', 'org-logos', true, 1048576, array['image/png', 'image/jpeg', 'image/webp'])
  on conflict (id) do update set public = excluded.public,
    file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

  execute $p$create policy "org logos: public read" on storage.objects for select to anon, authenticated
    using (bucket_id = 'org-logos')$p$;
  execute $p$create policy "org logos: members upload" on storage.objects for insert to authenticated
    with check (bucket_id = 'org-logos' and public.is_org_member(((storage.foldername(name))[1])::uuid))$p$;
  execute $p$create policy "org logos: members replace" on storage.objects for update to authenticated
    using (bucket_id = 'org-logos' and public.is_org_member(((storage.foldername(name))[1])::uuid))$p$;
  execute $p$create policy "org logos: members delete" on storage.objects for delete to authenticated
    using (bucket_id = 'org-logos' and public.is_org_member(((storage.foldername(name))[1])::uuid))$p$;
end
$$;
