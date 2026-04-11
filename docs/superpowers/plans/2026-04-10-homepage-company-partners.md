# Homepage Company And Partners Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a homepage admin login entry plus mocked company and partner sections without disturbing the existing certificate verification flow.

**Architecture:** Extend the existing public homepage component instead of introducing a new page composition layer. Localize the new homepage content inside the existing i18n message structure, render the new sections directly from `LookupHero`, and keep the login CTA as a secondary hero action linked to `/admin/login`.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Vitest, Testing Library, global CSS, in-repo i18n dictionaries

---

## File Map

- Create: `src/components/public/lookup-hero.test.tsx`
- Modify: `src/components/public/lookup-hero.tsx`
- Modify: `src/app/(public)/page.tsx`
- Modify: `src/lib/i18n/types.ts`
- Modify: `src/lib/i18n/messages/en.ts`
- Modify: `src/lib/i18n/messages/zh.ts`
- Modify: `src/app/globals.css`

### Task 1: Add Failing Homepage Coverage

**Files:**
- Create: `src/components/public/lookup-hero.test.tsx`

- [ ] **Step 1: Write the failing homepage test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getMessages } from "@/lib/i18n";
import { LookupHero } from "./lookup-hero";

describe("LookupHero", () => {
  it("renders the admin entry and mocked company content", () => {
    const messages = getMessages("en");
    const homeMessages = {
      ...messages.public.home,
      companyEyebrow: "About the Registry",
      companyTitle: "Trusted registry operations for enterprise certificates.",
      companyDescription:
        "We support issuer onboarding, public verification, and audit-ready credential records.",
      companyStats: [
        { label: "Active issuers", value: "48" },
        { label: "Certificates verified", value: "120K+" },
        { label: "Support coverage", value: "24/7" },
      ],
      partnersEyebrow: "Partners",
      partnersTitle: "Working with accredited issuers and enterprise programs.",
      partnersDescription:
        "Our mock partner roster shows how affiliated organizations can be introduced on the homepage.",
      partners: [
        {
          name: "Northbridge Compliance",
          category: "Issuer",
          description: "Delivers annual safety renewals for regional field teams.",
        },
      ],
    } as const;

    render(
      <LookupHero
        messages={homeMessages as never}
        signInLabel={messages.shared.actions.signIn}
      />,
    );

    expect(
      screen.getByRole("button", { name: /verify certificate/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /sign in/i })).toHaveAttribute(
      "href",
      "/admin/login",
    );
    expect(
      screen.getByText(/trusted registry operations for enterprise certificates/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/northbridge compliance/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run:

```bash
npx vitest run src/components/public/lookup-hero.test.tsx
```

Expected: FAIL because `LookupHero` does not yet render the login link or the new company and partner sections.

- [ ] **Step 3: Commit the red test**

```bash
git add src/components/public/lookup-hero.test.tsx
git commit -m "test: cover homepage admin entry and support sections"
```

### Task 2: Implement The Homepage Expansion

**Files:**
- Modify: `src/components/public/lookup-hero.tsx`
- Modify: `src/app/(public)/page.tsx`
- Modify: `src/lib/i18n/types.ts`
- Modify: `src/lib/i18n/messages/en.ts`
- Modify: `src/lib/i18n/messages/zh.ts`
- Modify: `src/app/globals.css`
- Test: `src/components/public/lookup-hero.test.tsx`

- [ ] **Step 1: Extend the i18n message shape for new homepage content**

```ts
home: {
  eyebrow: string;
  title: string;
  description: string;
  inputPlaceholder: string;
  submit: string;
  trustPublicTitle: string;
  trustPublicBody: string;
  trustStatusTitle: string;
  trustStatusBody: string;
  trustAdminTitle: string;
  trustAdminBody: string;
  companyEyebrow: string;
  companyTitle: string;
  companyDescription: string;
  companyStats: Array<{
    label: string;
    value: string;
  }>;
  partnersEyebrow: string;
  partnersTitle: string;
  partnersDescription: string;
  partners: Array<{
    name: string;
    category: string;
    description: string;
  }>;
};
```

- [ ] **Step 2: Add concrete English and Chinese homepage mock content**

```ts
companyEyebrow: "About the Registry",
companyTitle: "Trusted registry operations for enterprise certificates.",
companyDescription:
  "We support issuer onboarding, public verification, and audit-ready credential records.",
companyStats: [
  { label: "Active issuers", value: "48" },
  { label: "Certificates verified", value: "120K+" },
  { label: "Support coverage", value: "24/7" },
],
partnersEyebrow: "Partners",
partnersTitle: "Working with accredited issuers and enterprise programs.",
partnersDescription:
  "Our mock partner roster highlights the organizations that help maintain training quality and verification coverage.",
partners: [
  {
    name: "Northbridge Compliance",
    category: "Issuer",
    description: "Delivers annual safety renewals for regional field teams.",
  },
  {
    name: "Apex Industrial Academy",
    category: "Training Partner",
    description: "Coordinates practical assessments for frontline operations teams.",
  },
  {
    name: "Harbor Risk Group",
    category: "Audit Partner",
    description: "Supports periodic registry reviews and evidence readiness.",
  },
],
```

- [ ] **Step 3: Thread the sign-in label from the page into `LookupHero`**

```tsx
return (
  <LookupHero
    messages={messages.public.home}
    signInLabel={messages.shared.actions.signIn}
  />
);
```

- [ ] **Step 4: Implement the minimal homepage UI**

```tsx
import Link from "next/link";

export function LookupHero({
  messages,
  signInLabel,
}: {
  messages: Messages["public"]["home"];
  signInLabel: string;
}) {
  return (
    <main className="hero">
      <section className="hero__content">
        <p className="hero__eyebrow">{messages.eyebrow}</p>
        <h1>{messages.title}</h1>
        <p className="hero__copy">{messages.description}</p>
        <form action="/verify" className="hero__form">
          <label className="sr-only" htmlFor="certificateNo">
            {messages.inputPlaceholder}
          </label>
          <Input
            id="certificateNo"
            name="certificateNo"
            placeholder={messages.inputPlaceholder}
            required
          />
          <Button type="submit">{messages.submit}</Button>
          <Link className="button button--secondary" href="/admin/login">
            {signInLabel}
          </Link>
        </form>
      </section>

      <section className="trust-strip">{/* existing cards */}</section>

      <section className="homepage-section homepage-section--company">
        <div className="homepage-section__intro">
          <p className="hero__eyebrow">{messages.companyEyebrow}</p>
          <h2>{messages.companyTitle}</h2>
          <p>{messages.companyDescription}</p>
        </div>
        <div className="company-stats">
          {messages.companyStats.map((stat) => (
            <article className="company-stat" key={stat.label}>
              <p className="company-stat__value">{stat.value}</p>
              <p className="company-stat__label">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="homepage-section homepage-section--partners">
        <div className="homepage-section__intro">
          <p className="hero__eyebrow">{messages.partnersEyebrow}</p>
          <h2>{messages.partnersTitle}</h2>
          <p>{messages.partnersDescription}</p>
        </div>
        <div className="partner-grid">
          {messages.partners.map((partner) => (
            <article className="partner-card" key={partner.name}>
              <p className="partner-card__category">{partner.category}</p>
              <h3>{partner.name}</h3>
              <p>{partner.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
```

- [ ] **Step 5: Add homepage styles aligned with `DESIGN.md`**

```css
.hero__form {
  grid-template-columns: minmax(0, 1fr) auto auto;
}

.homepage-section {
  margin-top: 1.75rem;
  padding: 2.5rem;
  border-radius: 2rem;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: var(--shadow-card);
}

.homepage-section__intro h2 {
  margin: 0.85rem 0 0;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.06;
  letter-spacing: -0.03em;
}

.company-stats,
.partner-grid {
  display: grid;
  gap: 1rem;
  margin-top: 1.5rem;
}
```

- [ ] **Step 6: Run the focused test and verify it passes**

Run:

```bash
npx vitest run src/components/public/lookup-hero.test.tsx
```

Expected: PASS.

- [ ] **Step 7: Run broader verification**

Run:

```bash
npm run lint
npm test
```

Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add src/components/public/lookup-hero.tsx src/components/public/lookup-hero.test.tsx src/app/(public)/page.tsx src/lib/i18n/types.ts src/lib/i18n/messages/en.ts src/lib/i18n/messages/zh.ts src/app/globals.css
git commit -m "feat: expand homepage company and partner sections"
```

## Self-Review

### Spec Coverage

- Hero admin login entry: covered by Task 2 Steps 3 and 4
- Mocked company information: covered by Task 2 Steps 1, 2, and 4
- Mocked partner information: covered by Task 2 Steps 1, 2, and 4
- Localized English and Chinese copy: covered by Task 2 Steps 1 and 2
- Design alignment with `DESIGN.md`: covered by Task 2 Step 5
- Component regression coverage: covered by Task 1 and Task 2 Step 6

### Placeholder Scan

No `TODO`, `TBD`, or implied “handle later” steps remain.

### Type Consistency

`companyStats` and `partners` are defined once in the `Messages["public"]["home"]` shape and reused consistently in the dictionaries and component render path.
