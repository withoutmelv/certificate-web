create extension if not exists pgcrypto;

create table if not exists certificate_types (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists issuers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists certificates (
  id uuid primary key default gen_random_uuid(),
  certificate_no text not null unique,
  holder_name text not null,
  certificate_type_id uuid not null references certificate_types(id),
  issuer_id uuid not null references issuers(id),
  status text not null check (status in ('valid', 'revoked', 'suspended')),
  issued_at date not null,
  expires_at date,
  attachment_path text,
  notes text,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
