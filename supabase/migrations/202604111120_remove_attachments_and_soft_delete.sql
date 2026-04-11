begin;

drop policy if exists "public can read visible certificates" on public.certificates;

alter table public.certificates
  drop column if exists attachment_path,
  drop column if exists archived_at;

create policy "public can read visible certificates"
on public.certificates
for select
to anon
using (true);

drop policy if exists "authenticated can read private certificate attachments" on storage.objects;
drop policy if exists "authenticated can upload certificate attachments" on storage.objects;
drop policy if exists "authenticated can update certificate attachments" on storage.objects;
drop policy if exists "authenticated can delete certificate attachments" on storage.objects;

-- Existing storage objects and buckets must be removed via the Storage API or Supabase Studio.

commit;
