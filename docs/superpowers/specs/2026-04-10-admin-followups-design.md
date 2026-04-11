# Admin Follow-Ups Design

Date: 2026-04-10

## Summary

Tighten the admin experience by fixing list-page polish issues and filling functional gaps in list querying and navigation.

This batch covers:

- certificate list action cleanup and filter layout polish
- server-side pagination for dashboard and certificate list queries
- automatic certificate number generation for new records
- consistent back navigation on admin secondary pages

## Goals

- Make the certificate list actions match the simplified admin workflow
- Prevent long admin lists from loading all records at once
- Reduce manual entry when creating a certificate
- Make secondary admin pages easier to navigate

## Non-Goals

- Full admin redesign
- Hard deletion from storage
- Client-side infinite scroll
- Bulk admin operations

## Existing Gaps

- The certificate list filter row uses generic input styling, which leaves the select controls visually misaligned.
- The action column exposes too many state mutations for the intended admin workflow.
- Admin list queries return unbounded arrays, so both the dashboard and certificate page must trim in memory.
- New certificate creation requires manual number entry even though the system can generate identifiers.
- New, edit, and settings detail pages do not provide an explicit return path in the page body.

## Chosen Approach

Use a single paginated repository response for admin listing use cases and keep deletion soft by reusing the archive semantics under a new “Delete” action label.

This keeps the storage model stable while improving the admin UX and making pagination available to both dashboard panels and the certificate management table.

## Repository And Query Shape

Introduce a paginated admin query shape with:

- `page`
- `pageSize`
- `total`
- `records`

The certificate repository should support pagination directly so both the demo and Supabase implementations behave the same way.

## Certificate List Page

- Keep search, status, and sort as query params
- Add `page` as a query param
- Keep the current server-rendered form submission flow
- Replace action choices with:
  - `View`
  - `Edit`
  - `Invalidate`
  - `Delete`

`Invalidate` maps to the existing non-valid status path. The recommended behavior is to set the record to `revoked` because that best matches “invalid” in the current data model.

`Delete` remains soft delete by calling the existing archive behavior.

## Dashboard Page

Use paginated queries for:

- recent updates list
- expiring soon list

Summary cards can still derive counts from repository data, but the two visible lists should page independently through query params so the page can scale beyond the first five records.

## Certificate Number Generation

For the new certificate page:

- generate a random certificate number on the server before rendering
- prefill the form field with that value
- keep the field editable

The generated format should be short, readable, and collision-resistant enough for the current product scope, for example `CERT-8CHAR`.

## Back Navigation

Add a page-level back button to:

- new certificate page
- edit certificate page
- certificate types page
- issuers page

The button should use existing secondary button styling and return to the most natural parent route.

## Testing Strategy

- repository tests for pagination behavior and generated-number compatibility
- page tests for forwarding page params
- component tests for simplified actions and generated certificate number defaults
- admin shell/page tests for added back buttons where practical

## Design Governance

- Continue following `DESIGN.md`
- Keep admin controls restrained and functional
- Do not introduce new accent colors or ornamental patterns
