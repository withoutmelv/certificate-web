-- Real-environment smoke test seed
-- Safe to re-run. It inserts or updates one certificate record tied to the
-- seeded certificate type and issuer from supabase/seed.sql.

insert into public.certificates (
  certificate_no,
  holder_name,
  certificate_type_id,
  issuer_id,
  status,
  issued_at,
  expires_at,
  notes
)
select
  'CERT-REAL-001',
  'Ava Chen',
  ct.id,
  i.id,
  'valid',
  date '2026-01-15',
  date '2027-01-15',
  'Real Supabase smoke-test record'
from public.certificate_types ct
join public.issuers i on i.code = 'ACME'
where ct.code = 'WAH'
on conflict (certificate_no)
do update set
  holder_name = excluded.holder_name,
  certificate_type_id = excluded.certificate_type_id,
  issuer_id = excluded.issuer_id,
  status = excluded.status,
  issued_at = excluded.issued_at,
  expires_at = excluded.expires_at,
  notes = excluded.notes,
  archived_at = null,
  updated_at = now();
