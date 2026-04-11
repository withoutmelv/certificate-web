# Admin Demo Login Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update the admin demo login credentials and prefill the login form with them.

**Architecture:** Keep the existing login action and login form structure. Change only the demo constants, localized hint text, and input defaults, with a focused component test guarding the prefill behavior.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Vitest, Testing Library

---

## File Map

- Modify: `src/app/admin/actions/auth.ts`
- Modify: `src/components/admin/login-form.tsx`
- Modify: `src/components/admin/login-form.test.tsx`
- Modify: `src/lib/i18n/messages/en.ts`
- Modify: `src/lib/i18n/messages/zh.ts`
