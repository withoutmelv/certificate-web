begin;

alter table public.certificates
  drop column if exists attachment_path,
  drop column if exists archived_at;

drop policy if exists "public can read visible certificates" on public.certificates;
create policy "public can read visible certificates"
on public.certificates
for select
to anon
using (true);

drop policy if exists "authenticated can read private certificate attachments" on storage.objects;
drop policy if exists "authenticated can upload certificate attachments" on storage.objects;
drop policy if exists "authenticated can update certificate attachments" on storage.objects;
drop policy if exists "authenticated can delete certificate attachments" on storage.objects;

delete from storage.objects
where bucket_id = 'certificate-attachments';

delete from storage.buckets
where id = 'certificate-attachments';

commit;
