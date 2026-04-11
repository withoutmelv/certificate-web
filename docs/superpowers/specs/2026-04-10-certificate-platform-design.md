# Certificate Verification And Record Management Platform Design

Date: 2026-04-10

## Summary

Build a certificate verification platform inspired by the public lookup flow of `winda.globalwindsafety.org`, but narrowed to two V1 jobs:

1. Public certificate verification by certificate number
2. Internal record management by a single admin

The recommended implementation is a single `Next.js` application using App Router, deployed on `Vercel`, with `Supabase` providing Postgres, admin authentication, and optional file storage.

## Goals

- Let any visitor verify a certificate by entering a certificate number
- Show a single certificate record per certificate number
- Expose full public certificate details for matched records
- Give one internal admin a protected interface to create, edit, revoke, suspend, manually renew, archive, and optionally attach certificate files
- Support multiple certificate types and multiple issuers without code changes
- Work well on both desktop and mobile

## Non-Goals For V1

- Enterprise customer accounts
- Multi-role permissions
- Approval workflows
- Bulk import/export
- Per-person profile pages with multiple certificates
- Public self-service certificate applications or renewals

## Product Scope

### Public Experience

- Homepage with one primary action: verify by certificate number
- Validation hint for certificate number format
- Public result page for a matched certificate
- Clear not-found state
- Distinct display treatment for valid, expired, revoked, and suspended records

### Admin Experience

- Login page for one internal admin account
- Dashboard with quick counts and expiring-soon visibility
- Certificate list with search, filter, and sort
- Create and edit certificate records
- Change status to revoked or suspended
- Manually renew a record by updating expiry-related data or reissuing the record in admin
- Archive records instead of hard deleting by default
- Optional attachment upload for internal record keeping
- Lightweight settings screens for certificate types and issuers

## Recommended Architecture

### Application Boundary

Use one `Next.js` App Router codebase with:

- Public routes under `/`
- Protected admin routes under `/admin`
- Shared server-side access to database and storage

This is preferred over splitting frontend and admin into separate apps because the current scope is small, there is one admin user, and the fastest path to a maintainable V1 is a single deployment unit.

### Infrastructure

- Frontend/runtime: `Next.js`
- Hosting: `Vercel`
- Database: `Supabase Postgres`
- Authentication: `Supabase Auth`
- File storage: `Supabase Storage`

## Route Map

### Public Routes

- `/`
  - certificate lookup homepage
- `/verify`
  - accepts certificate number search input and redirects or renders lookup result handling
- `/certificate/[certificateNo]`
  - public certificate detail page

### Admin Routes

- `/admin/login`
  - admin authentication
- `/admin`
  - dashboard
- `/admin/certificates`
  - searchable certificate list
- `/admin/certificates/new`
  - create record form
- `/admin/certificates/[id]/edit`
  - edit record form
- `/admin/settings`
  - links to certificate type and issuer management

## Data Model

### `certificates`

- `id`
- `certificate_no`
  - unique, required
- `holder_name`
  - required
- `certificate_type_id`
  - required, foreign key
- `issuer_id`
  - required, foreign key
- `status`
  - base workflow status
- `issued_at`
  - required
- `expires_at`
  - nullable if some certificate types do not expire
- `attachment_path`
  - nullable
- `notes`
  - internal notes, nullable
- `archived_at`
  - nullable, used instead of hard deletion
- `created_at`
- `updated_at`

### `certificate_types`

- `id`
- `name`
- `code`
- `active`
- `created_at`
- `updated_at`

### `issuers`

- `id`
- `name`
- `code`
- `active`
- `created_at`
- `updated_at`

### Optional Supporting Table

If change history becomes necessary during implementation, add an internal audit table:

- `certificate_activity_logs`
  - actor
  - action
  - target id
  - timestamp
  - before/after payload summary

This is optional for V1 and should only be added if the implementation cost is small.

## Status Rules

Persist a manageable base status in the database:

- `valid`
- `revoked`
- `suspended`

Derive the public display status at read time:

- show `expired` when `status = valid` and `expires_at` is in the past
- show `valid` when `status = valid` and `expires_at` is empty or in the future
- show `revoked` when `status = revoked`
- show `suspended` when `status = suspended`

This avoids storing stale computed state that can drift over time.

Archived records should not be returned from public lookup.

## Public UX Design

### Homepage

The homepage should be intentionally narrow:

- large certificate number input
- primary verification CTA
- short explanation of how to verify
- guidance for users who cannot find a certificate

The page should not try to become a training portal, marketing site, or multi-tool dashboard in V1.

### Result Page

For a matching record, show:

- holder name
- certificate number
- certificate type
- issuer
- issued date
- expiry date
- status

Public display treatment:

- `valid`: positive, trustworthy presentation
- `expired`: caution state with explicit expiry message
- `revoked` or `suspended`: warning state with strong contrast and clear wording
- `not found`: neutral empty state with retry guidance and contact direction

### Attachment Handling

Attachments are optional.

Default V1 rule:

- attachments are stored for admin use
- public attachment download is disabled by default

This avoids accidental leakage of files that may contain more information than the public result page should expose. If public file visibility is needed later, add an explicit boolean field and separate public-safe storage rules.

## Admin UX Design

### Dashboard

The dashboard should stay lightweight:

- total records
- valid records
- expiring soon records
- recently updated records

### Certificate List

Support:

- search by certificate number
- search by holder name
- filter by status
- sort by updated date
- sort by expiry date

Each row should allow:

- edit
- open public page
- revoke
- suspend
- archive

### Certificate Form

Fields:

- certificate number
- holder name
- certificate type
- issuer
- issued date
- expiry date
- status
- optional attachment upload
- internal notes

Validation:

- certificate number must be unique
- required fields must block save when empty
- date rules must be coherent
- invalid file types or oversized files must be rejected clearly

### Settings

V1 should include simple CRUD or at least create/update/disable management for:

- certificate types
- issuers

Disabling is preferred over deletion to avoid breaking historical records.

## Security And Permissions

### Public Access

- public routes are open
- public queries only return non-archived records

### Admin Access

- all `/admin` routes require a valid admin session
- V1 assumes a single admin user
- no role matrix is required yet

### Data Protection

- internal notes are never exposed publicly
- archived records are hidden from public lookup
- attachments are private by default

## Error Handling

### Public Errors

- malformed certificate number: inline validation on the form
- not found: friendly empty state, not a crash page
- backend failure: generic service-unavailable style message without leaking internal detail

### Admin Errors

- failed save: preserve form values and show actionable error
- unique constraint conflict: explain duplicate certificate number clearly
- attachment upload failure: keep record save and file upload handling separate enough to explain what succeeded and what failed

## Responsive Design Direction

- public lookup must be mobile friendly first-class, not desktop-only
- admin pages must also remain usable on mobile, but table-heavy screens can collapse into stacked cards on smaller screens
- desktop remains the best experience for admin record maintenance

## Frontend Design Governance

- Frontend implementation and UI review in this repository must be audited against the root `DESIGN.md`
- `DESIGN.md` is the primary visual reference for typography, color, spacing, component treatment, and interaction tone
- Any intentional deviation from `DESIGN.md` should be documented in implementation review notes

## Technical Implementation Notes

- Use server-side data access for reads and writes that touch certificate records
- Keep public lookup logic in one focused service layer so status derivation is consistent across homepage search handling and result pages
- Keep admin form validation shared between client and server where possible
- Keep database schema intentionally small; avoid premature user, organization, and workflow abstractions

## Testing Strategy

### Functional Coverage

- public lookup success for valid record
- public lookup not found
- derived expired status display
- revoked and suspended display
- admin login guard on protected routes
- create certificate flow
- edit certificate flow
- archive behavior removing record from public lookup
- optional attachment upload flow

### Suggested Test Mix

- unit tests for status derivation and validation helpers
- integration tests for record create/edit/archive actions
- end-to-end tests for public lookup and admin critical flows

## Rollout Sequence

1. Initialize `Next.js` app with App Router and styling baseline
2. Integrate `Supabase`
3. Implement database schema and migrations
4. Build public lookup flow
5. Build admin authentication
6. Build admin certificate list and form
7. Add optional attachment upload
8. Add settings screens for certificate types and issuers
9. Add tests and deployment configuration

## Future Expansion Paths

If the platform grows later, the next logical additions are:

- enterprise/customer access
- bulk import/export
- audit trail
- QR code verification links
- approval workflows
- multi-admin role separation

These are intentionally deferred to keep V1 small and shippable.
