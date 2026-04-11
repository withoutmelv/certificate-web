insert into certificate_types (id, name, code)
values
  ('00000000-0000-0000-0000-000000000101', 'Working at Height', 'WAH'),
  ('00000000-0000-0000-0000-000000000102', 'First Aid', 'FA'),
  ('00000000-0000-0000-0000-000000000103', 'Electrical Safety', 'ELEC')
on conflict (code) do nothing;

insert into issuers (id, name, code)
values
  ('00000000-0000-0000-0000-000000000201', 'Acme Safety', 'ACME'),
  ('00000000-0000-0000-0000-000000000202', 'Northwind Training', 'NWT')
on conflict (code) do nothing;
