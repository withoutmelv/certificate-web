# Admin Pagination Display Design

Date: 2026-04-11

## Summary

Adjust the admin pagination UX so pagination controls are always visible and the default page size is 10 records across both the certificates page and the dashboard list panels.

## Goals

- Always show pagination controls, even when only one page exists
- Set the default admin page size to 10
- Keep the existing server-rendered pagination flow

## Chosen Approach

- Remove the `totalPages <= 1` early return from the shared pagination component
- Render disabled previous/next controls when navigation is unavailable
- Change the default page size constants in the certificates page and dashboard page from `2` to `10`

## Scope

- `src/components/admin/pagination-controls.tsx`
- `src/app/admin/certificates/page.tsx`
- `src/app/admin/page.tsx`
- related tests
