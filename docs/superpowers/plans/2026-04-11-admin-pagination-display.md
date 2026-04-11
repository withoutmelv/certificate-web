# Admin Pagination Display Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make admin pagination controls always visible and restore the default page size to 10.

**Architecture:** Reuse the existing shared pagination component and adjust only its rendering behavior and disabled-state treatment. Keep the current query-param pagination flow unchanged.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Vitest, Testing Library

---

## File Map

- Modify: `src/components/admin/pagination-controls.tsx`
- Modify: `src/app/admin/certificates/page.tsx`
- Modify: `src/app/admin/page.tsx`
- Modify: `src/app/admin/certificates/page.test.tsx`
- Modify: `src/app/admin/page.test.tsx`
