# Bilingual I18n Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add full English and Simplified Chinese support across the public site and admin UI without changing existing URLs.

**Architecture:** Keep locale resolution server-first. Resolve locale from cookie or browser headers, load an in-repo message dictionary, and pass localized messages into server and client UI through a small i18n boundary. Persist manual language choice in a cookie and preserve the current path while switching.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, server actions, cookies/headers APIs, Vitest, Testing Library, Playwright

---

## File Map

- Create: `src/lib/i18n/types.ts`
- Create: `src/lib/i18n/messages/en.ts`
- Create: `src/lib/i18n/messages/zh.ts`
- Create: `src/lib/i18n/index.ts`
- Create: `src/lib/i18n/resolve-locale.ts`
- Create: `src/lib/i18n/resolve-locale.test.ts`
- Create: `src/components/providers/i18n-provider.tsx`
- Create: `src/components/shared/language-switcher.tsx`
- Create: `src/components/shared/language-switcher.test.tsx`
- Create: `src/app/actions/locale.ts`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/(public)/layout.tsx`
- Modify: `src/components/public/lookup-hero.tsx`
- Modify: `src/components/public/not-found-state.tsx`
- Modify: `src/components/public/result-panel.tsx`
- Modify: `src/components/admin/admin-shell.tsx`
- Modify: `src/components/admin/login-form.tsx`
- Modify: `src/components/admin/settings-create-form.tsx`
- Modify: `src/components/admin/settings-list.tsx`
- Modify: `src/components/admin/dashboard-cards.tsx`
- Modify: `src/components/admin/certificates-table.tsx`
- Modify: `src/components/admin/certificate-form.tsx`
- Modify: `src/app/admin/page.tsx`
- Modify: `src/app/admin/certificates/page.tsx`
- Modify: `src/app/admin/certificates/new/page.tsx`
- Modify: `src/app/admin/certificates/[id]/edit/page.tsx`
- Modify: `src/app/admin/settings/page.tsx`
- Modify: `src/app/admin/settings/certificate-types/page.tsx`
- Modify: `src/app/admin/settings/issuers/page.tsx`
- Modify: `src/app/admin/login/page.tsx`
- Modify: `src/app/not-found.tsx`
- Modify: `src/proxy.ts`
- Modify: `tests/e2e/public-lookup.spec.ts`

## Task 1: Build Locale Resolution And Dictionaries

**Files:**
- Create: `src/lib/i18n/types.ts`
- Create: `src/lib/i18n/messages/en.ts`
- Create: `src/lib/i18n/messages/zh.ts`
- Create: `src/lib/i18n/index.ts`
- Create: `src/lib/i18n/resolve-locale.ts`
- Create: `src/lib/i18n/resolve-locale.test.ts`

- [ ] **Step 1: Write failing locale resolution tests**

```ts
import { describe, expect, it } from "vitest";
import { detectLocale } from "./resolve-locale";

describe("detectLocale", () => {
  it("prefers the locale cookie", () => {
    expect(detectLocale({ cookieLocale: "zh", acceptLanguage: "en-US,en;q=0.9" })).toBe("zh");
  });

  it("falls back to zh when browser language starts with zh", () => {
    expect(detectLocale({ cookieLocale: null, acceptLanguage: "zh-CN,zh;q=0.9,en;q=0.8" })).toBe("zh");
  });
});
```

- [ ] **Step 2: Run the test and confirm it fails**

Run:

```bash
npx vitest run src/lib/i18n/resolve-locale.test.ts
```

Expected: FAIL because the i18n files do not exist yet.

- [ ] **Step 3: Add locale types and dictionaries**

Create types and grouped dictionaries for `shared`, `public`, `admin`, and `meta`.

- [ ] **Step 4: Implement locale detection**

Use `cookies()` and `headers()` in a server helper, with a pure helper function for tests.

- [ ] **Step 5: Re-run the locale tests**

Run:

```bash
npx vitest run src/lib/i18n/resolve-locale.test.ts
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/lib/i18n
git commit -m "feat: add i18n dictionaries and locale resolution"
```

## Task 2: Add Locale Provider And Language Switcher

**Files:**
- Create: `src/components/providers/i18n-provider.tsx`
- Create: `src/components/shared/language-switcher.tsx`
- Create: `src/components/shared/language-switcher.test.tsx`
- Create: `src/app/actions/locale.ts`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/(public)/layout.tsx`
- Modify: `src/components/admin/admin-shell.tsx`
- Modify: `src/proxy.ts`

- [ ] **Step 1: Write a failing switcher test**

```tsx
import { render, screen } from "@testing-library/react";
import { LanguageSwitcher } from "./language-switcher";

it("renders Chinese and English options", () => {
  render(<LanguageSwitcher currentLocale="en" />);
  expect(screen.getByRole("button", { name: /中文/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /english/i })).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the test and confirm it fails**

```bash
npx vitest run src/components/shared/language-switcher.test.tsx
```

- [ ] **Step 3: Implement the provider and switcher**

Use a client provider for client-only components and a server action that writes the `locale` cookie and redirects back to the current path.

- [ ] **Step 4: Thread locale into the app shell**

Update root layout to resolve locale and set `<html lang>`. Add the switcher to the public header and admin sidebar.

- [ ] **Step 5: Re-run the switcher test**

```bash
npx vitest run src/components/shared/language-switcher.test.tsx
```

- [ ] **Step 6: Commit**

```bash
git add src/components/providers src/components/shared src/app/actions/locale.ts src/app/layout.tsx src/app/(public)/layout.tsx src/components/admin/admin-shell.tsx src/proxy.ts
git commit -m "feat: add locale switching infrastructure"
```

## Task 3: Localize Public And Admin UI

**Files:**
- Modify: `src/components/public/lookup-hero.tsx`
- Modify: `src/components/public/not-found-state.tsx`
- Modify: `src/components/public/result-panel.tsx`
- Modify: `src/components/admin/login-form.tsx`
- Modify: `src/components/admin/settings-create-form.tsx`
- Modify: `src/components/admin/settings-list.tsx`
- Modify: `src/components/admin/dashboard-cards.tsx`
- Modify: `src/components/admin/certificates-table.tsx`
- Modify: `src/components/admin/certificate-form.tsx`
- Modify: `src/app/admin/page.tsx`
- Modify: `src/app/admin/certificates/page.tsx`
- Modify: `src/app/admin/certificates/new/page.tsx`
- Modify: `src/app/admin/certificates/[id]/edit/page.tsx`
- Modify: `src/app/admin/settings/page.tsx`
- Modify: `src/app/admin/settings/certificate-types/page.tsx`
- Modify: `src/app/admin/settings/issuers/page.tsx`
- Modify: `src/app/admin/login/page.tsx`

- [ ] **Step 1: Write a failing bilingual component test**

Add one component test proving Chinese strings render for a key admin or public component.

- [ ] **Step 2: Run the test and confirm it fails**

```bash
npx vitest run src/components/public/result-panel.test.tsx src/components/admin/login-form.test.tsx
```

- [ ] **Step 3: Replace hardcoded strings with dictionary lookups**

Keep internal values like `valid` or `revoked` unchanged in code, but translate their display labels through shared messages.

- [ ] **Step 4: Re-run the affected component tests**

```bash
npx vitest run src/components/public/result-panel.test.tsx src/components/admin/login-form.test.tsx src/components/admin/certificate-form.test.tsx
```

- [ ] **Step 5: Commit**

```bash
git add src/components/public src/components/admin src/app/admin
git commit -m "feat: localize public and admin ui"
```

## Task 4: Add End-to-End Coverage And Regression Verification

**Files:**
- Modify: `tests/e2e/public-lookup.spec.ts`
- Modify: `playwright.config.ts`
- Modify: `README.md`

- [ ] **Step 1: Add one browser-locale test and one manual-switch test**

Cover:

- first visit with `zh-CN` browser locale shows Chinese UI
- manual switch persists and survives navigation

- [ ] **Step 2: Run the E2E suite**

```bash
npx playwright test
```

Expected: PASS.

- [ ] **Step 3: Run the full regression suite**

```bash
npm run lint
npx vitest run
npm run build
npx playwright test
```

Expected: all commands pass.

- [ ] **Step 4: Commit**

```bash
git add tests/e2e/public-lookup.spec.ts playwright.config.ts README.md
git commit -m "test: verify bilingual i18n flows"
```

## Self-Review

### Spec Coverage

- URLs unchanged: covered by Tasks 2 and 3
- Cookie-first, browser-second locale resolution: covered by Task 1 and Task 2
- Full public + admin UI translation: covered by Task 3
- Switcher in both shells: covered by Task 2
- `html lang` alignment: covered by Task 2
- E2E coverage for browser language and manual switching: covered by Task 4

### Placeholder Scan

- No `TODO` or `TBD` placeholders remain
- Each task includes explicit files and verification commands

### Type Consistency

- Locale types are introduced before provider and UI usage
- Shared dictionaries back all later component translations
