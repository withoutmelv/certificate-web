-- Certificate platform RLS policies
-- Assumption for V1:
--   - Public users may verify certificates by certificate number
--   - Authenticated users in Supabase Auth are treated as internal admins
--   - Storage bucket `certificate-attachments` is private

begin;

-- Enable RLS on application tables
alter table public.certificate_types enable row level security;
alter table public.issuers enable row level security;
alter table public.certificates enable row level security;

-- Re-runnable cleanup
drop policy if exists "public can read certificate types" on public.certificate_types;
drop policy if exists "authenticated can manage certificate types" on public.certificate_types;

drop policy if exists "public can read issuers" on public.issuers;
drop policy if exists "authenticated can manage issuers" on public.issuers;

drop policy if exists "public can read visible certificates" on public.certificates;
drop policy if exists "authenticated can read all certificates" on public.certificates;
drop policy if exists "authenticated can insert certificates" on public.certificates;
drop policy if exists "authenticated can update certificates" on public.certificates;
drop policy if exists "authenticated can delete certificates" on public.certificates;

drop policy if exists "authenticated can read private certificate attachments" on storage.objects;
drop policy if exists "authenticated can upload certificate attachments" on storage.objects;
drop policy if exists "authenticated can update certificate attachments" on storage.objects;
drop policy if exists "authenticated can delete certificate attachments" on storage.objects;

-- Reference tables: safe to expose for public certificate rendering
create policy "public can read certificate types"
on public.certificate_types
for select
to anon, authenticated
using (true);

create policy "authenticated can manage certificate types"
on public.certificate_types
for all
to authenticated
using (true)
with check (true);

create policy "public can read issuers"
on public.issuers
for select
to anon, authenticated
using (true);

create policy "authenticated can manage issuers"
on public.issuers
for all
to authenticated
using (true)
with check (true);

-- Certificates:
-- public may only read non-archived rows
create policy "public can read visible certificates"
on public.certificates
for select
to anon
using (archived_at is null);

create policy "authenticated can read all certificates"
on public.certificates
for select
to authenticated
using (true);

create policy "authenticated can insert certificates"
on public.certificates
for insert
to authenticated
with check (true);

create policy "authenticated can update certificates"
on public.certificates
for update
to authenticated
using (true)
with check (true);

create policy "authenticated can delete certificates"
on public.certificates
for delete
to authenticated
using (true);

-- Private storage bucket for certificate attachments
insert into storage.buckets (id, name, public)
values ('certificate-attachments', 'certificate-attachments', false)
on conflict (id) do update
set public = excluded.public;

create policy "authenticated can read private certificate attachments"
on storage.objects
for select
to authenticated
using (bucket_id = 'certificate-attachments');

create policy "authenticated can upload certificate attachments"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'certificate-attachments');

create policy "authenticated can update certificate attachments"
on storage.objects
for update
to authenticated
using (bucket_id = 'certificate-attachments')
with check (bucket_id = 'certificate-attachments');

create policy "authenticated can delete certificate attachments"
on storage.objects
for delete
to authenticated
using (bucket_id = 'certificate-attachments');

commit;
