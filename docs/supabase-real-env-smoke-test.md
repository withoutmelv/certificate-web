# Supabase Real Environment Smoke Test

Use this after `.env.local`, schema SQL, seed SQL, and RLS are configured.

## 1. Confirm Environment

- `NEXT_PUBLIC_SUPABASE_URL` is set in `.env.local`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is set in `.env.local`
- The app has been restarted after changing env vars

Run:

```bash
npm run dev
```

## 2. Confirm Supabase Setup

In Supabase:

- `certificate_types`, `issuers`, and `certificates` tables exist
- At least one admin user exists in `Authentication > Users`

## 3. Insert One Real Smoke-Test Certificate

Run this in Supabase `SQL Editor`:

[smoke-test-certificate.sql](/Users/withoutmelv/work/certificate-web/supabase/smoke-test-certificate.sql)

Expected result:

- one row is inserted or updated with certificate number `CERT-REAL-001`

## 4. Verify Public Lookup

1. Open `http://localhost:3000/`
2. Search for `CERT-REAL-001`

Expected:

- result page renders
- holder name is `Ava Chen`
- certificate type is `Working at Height`
- issuer is `Acme Safety`
- status is `valid`

## 5. Verify Admin Login

1. Open `http://localhost:3000/admin/login`
2. Sign in with the Supabase Auth user you created

Expected:

- successful login redirects to `/admin`
- opening `/admin/login` again while logged in redirects back to `/admin`
- opening `/admin` in a fresh private window redirects to `/admin/login`

## 6. Verify Admin CRUD

1. Open `/admin/certificates`
2. Confirm `CERT-REAL-001` appears in the list
3. Open `/admin/certificates/new`
4. Create a second certificate, for example `CERT-REAL-002`
5. Return to the public homepage and search for `CERT-REAL-002`
6. Go back to `/admin/certificates` and delete `CERT-REAL-002`
7. Refresh the list and search `CERT-REAL-002` again on the public homepage

Expected:

- the new certificate shows up in admin immediately
- public lookup can find the newly created certificate
- deleted certificates disappear from admin
- deleted certificates return not found in public lookup

## 7. Verify Settings

1. Open `/admin/settings/certificate-types`
2. Open `/admin/settings/issuers`
3. Confirm seeded values are visible
4. Add one new type or issuer

Expected:

- list pages load
- new values are saved and displayed after redirect

## 8. If Something Fails

Check these first:

- Wrong admin credentials: verify the user exists in `Authentication > Users`
- Public lookup returns not found: confirm the certificate exists in `public.certificates`
- Admin pages redirect unexpectedly: clear cookies and log in again
- Delete does not take effect: confirm the row is actually removed from `public.certificates`
