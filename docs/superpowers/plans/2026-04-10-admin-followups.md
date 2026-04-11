# Admin Follow-Ups Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close the current admin UX and data-query gaps by adding pagination, generated certificate numbers, simplified list actions, and page-level back navigation.

**Architecture:** Keep the admin UI server-rendered and extend the repository boundary with a paginated list result shared by the dashboard and certificates page. Reuse existing archive semantics for soft delete, keep certificate identifiers editable after generation, and add back-button affordances directly in page components.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Vitest, Testing Library, server actions, demo repository, Supabase repository

---

## File Map

- Create: `src/lib/certificates/number.ts`
- Create: `src/lib/certificates/number.test.ts`
- Modify: `src/lib/certificates/repository.ts`
- Modify: `src/lib/certificates/demo-repository.ts`
- Modify: `src/lib/certificates/demo-repository.test.ts`
- Modify: `src/lib/certificates/supabase-repository.ts`
- Modify: `src/app/admin/page.tsx`
- Modify: `src/app/admin/page.test.tsx`
- Modify: `src/app/admin/certificates/page.tsx`
- Modify: `src/app/admin/certificates/page.test.tsx`
- Modify: `src/components/admin/certificates-table.tsx`
- Modify: `src/components/admin/certificate-form.tsx`
- Modify: `src/components/admin/certificate-form.test.tsx`
- Modify: `src/app/admin/certificates/new/page.tsx`
- Modify: `src/app/admin/certificates/[id]/edit/page.tsx`
- Modify: `src/app/admin/settings/certificate-types/page.tsx`
- Modify: `src/app/admin/settings/issuers/page.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/lib/i18n/messages/en.ts`
- Modify: `src/lib/i18n/messages/zh.ts`
- Modify: `src/lib/i18n/types.ts`

## Task 1: Add Repository Pagination And Number Generation

## Task 2: Update Certificates List Actions And Pagination UI

## Task 3: Update Dashboard Pagination And Secondary Navigation

## Task 4: Verify With Focused Tests, Full Tests, And Build
