# Admin Home Entry Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a clear "back to home" entry on the admin login page and in the admin sidebar so users can return to the public homepage from both admin entry points.

**Architecture:** Extend existing i18n message shapes with a dedicated home-return label, cover the new links with focused component tests, and reuse the current button/sidebar navigation styles so the new entry matches the existing Apple-inspired admin UI. Keep the login page change local to `LoginForm` and the admin chrome change local to `AdminShell`.

**Tech Stack:** Next.js App Router, React, Vitest, Testing Library, TypeScript

---

### Task 1: Add failing coverage for the new home entries

**Files:**
- Modify: `src/components/admin/login-form.test.tsx`
- Modify: `src/components/admin/admin-shell.test.tsx`

- [ ] **Step 1: Write the failing tests**

```tsx
expect(screen.getByRole("link", { name: /back to home/i })).toHaveAttribute(
  "href",
  "/",
);
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- src/components/admin/login-form.test.tsx src/components/admin/admin-shell.test.tsx`
Expected: FAIL because the new link is not rendered yet.

### Task 2: Implement the login-page and sidebar entries

**Files:**
- Modify: `src/components/admin/login-form.tsx`
- Modify: `src/components/admin/admin-shell.tsx`
- Modify: `src/lib/i18n/types.ts`
- Modify: `src/lib/i18n/messages/en.ts`
- Modify: `src/lib/i18n/messages/zh.ts`

- [ ] **Step 1: Add the new i18n label**

```ts
backToHome: "Back to Home";
```

- [ ] **Step 2: Render the login-page link**

```tsx
<Link className="button button--secondary" href="/">
  {messages.shared.actions.backToHome}
</Link>
```

- [ ] **Step 3: Render the sidebar navigation entry**

```tsx
<Link href="/">{messages.shared.actions.backToHome}</Link>
```

- [ ] **Step 4: Run the focused tests to verify they pass**

Run: `npm test -- src/components/admin/login-form.test.tsx src/components/admin/admin-shell.test.tsx`
Expected: PASS

### Task 3: Verify no admin regressions in touched areas

**Files:**
- Test: `src/app/admin/login/page.test.tsx`

- [ ] **Step 1: Run a broader targeted admin test pass**

Run: `npm test -- src/components/admin/login-form.test.tsx src/components/admin/admin-shell.test.tsx src/app/admin/login/page.test.tsx`
Expected: PASS
