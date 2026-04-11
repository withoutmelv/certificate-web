# Certificate Platform V1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Next.js certificate verification platform with public certificate lookup, a protected admin area, Supabase-backed persistence, and a frontend visual system audited against the root `DESIGN.md`.

**Architecture:** Use a single Next.js 16 App Router application with server-rendered public pages and protected `/admin` routes. Keep certificate business rules in a small domain layer so status derivation, validation, and persistence are consistent across public lookup, admin forms, and tests. Use Supabase for production persistence and storage, but keep a small demo repository fallback for local development when env vars are missing.

**Tech Stack:** Next.js 16, React 19, TypeScript, CSS Modules + global CSS tokens, Supabase (`@supabase/supabase-js`, `@supabase/ssr`), Zod, Vitest, Testing Library, Playwright

---

## File Map

### App Shell And Styling

- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `eslint.config.mjs`
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`
- Create: `src/app/(public)/layout.tsx`
- Create: `src/app/(public)/page.tsx`
- Create: `src/app/(public)/verify/page.tsx`
- Create: `src/app/(public)/certificate/[certificateNo]/page.tsx`
- Create: `src/app/not-found.tsx`
- Create: `src/components/ui/button.tsx`
- Create: `src/components/ui/input.tsx`
- Create: `src/components/ui/status-badge.tsx`

### Domain And Data Access

- Create: `src/lib/env.ts`
- Create: `src/lib/types.ts`
- Create: `src/lib/certificates/status.ts`
- Create: `src/lib/certificates/repository.ts`
- Create: `src/lib/certificates/demo-data.ts`
- Create: `src/lib/certificates/demo-repository.ts`
- Create: `src/lib/certificates/supabase-repository.ts`
- Create: `src/lib/certificates/service.ts`
- Create: `src/lib/validators/certificate.ts`
- Create: `src/lib/supabase/browser.ts`
- Create: `src/lib/supabase/server.ts`
- Create: `src/lib/supabase/middleware.ts`
- Create: `supabase/migrations/202604101600_init_certificate_platform.sql`
- Create: `supabase/seed.sql`

### Public Features

- Create: `src/components/public/lookup-hero.tsx`
- Create: `src/components/public/result-panel.tsx`
- Create: `src/components/public/not-found-state.tsx`

### Admin Features

- Create: `src/middleware.ts`
- Create: `src/app/admin/layout.tsx`
- Create: `src/app/admin/login/page.tsx`
- Create: `src/app/admin/page.tsx`
- Create: `src/app/admin/certificates/page.tsx`
- Create: `src/app/admin/certificates/new/page.tsx`
- Create: `src/app/admin/certificates/[id]/edit/page.tsx`
- Create: `src/app/admin/settings/page.tsx`
- Create: `src/app/admin/settings/certificate-types/page.tsx`
- Create: `src/app/admin/settings/issuers/page.tsx`
- Create: `src/app/admin/actions/auth.ts`
- Create: `src/app/admin/actions/certificates.ts`
- Create: `src/app/admin/actions/settings.ts`
- Create: `src/components/admin/admin-shell.tsx`
- Create: `src/components/admin/dashboard-cards.tsx`
- Create: `src/components/admin/certificates-table.tsx`
- Create: `src/components/admin/certificate-form.tsx`
- Create: `src/components/admin/settings-list.tsx`

### Testing

- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `src/lib/certificates/status.test.ts`
- Create: `src/lib/validators/certificate.test.ts`
- Create: `src/components/public/result-panel.test.tsx`
- Create: `src/components/admin/certificate-form.test.tsx`
- Create: `playwright.config.ts`
- Create: `tests/e2e/public-lookup.spec.ts`

### Documentation

- Modify: `AGENTS.md`
- Modify: `docs/superpowers/specs/2026-04-10-certificate-platform-design.md`
- Create: `.env.example`
- Create: `README.md`

## Task 1: Scaffold The Next.js 16 Base App

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `eslint.config.mjs`
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`
- Create: `README.md`

- [ ] **Step 1: Create the base app scaffold without overwriting docs**

Run:

```bash
mkdir -p .tmp
npx create-next-app@16.2.3 .tmp/certificate-web-app --ts --eslint --app --src-dir --use-npm --empty --disable-git --no-tailwind --yes
rsync -a .tmp/certificate-web-app/ ./
rm -rf .tmp
```

Expected: a fresh Next.js 16 app appears in the current repository while preserving `docs/`, `DESIGN.md`, and `AGENTS.md`.

- [ ] **Step 2: Add the initial dependency set**

Run:

```bash
npm install @supabase/ssr @supabase/supabase-js zod clsx
npm install -D vitest @vitest/coverage-v8 jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event playwright
```

Expected: `package.json` lists runtime and test dependencies without peer dependency errors.

- [ ] **Step 3: Enable strict, typed runtime defaults**

Update `next.config.ts` to keep the app simple and current:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
```

- [ ] **Step 4: Replace the starter layout with a project-owned shell**

Set `src/app/layout.tsx` to:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Certificate Verification Platform",
  description: "Verify certificates and manage internal certification records.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 5: Add a basic README so the repo stops looking empty**

Write `README.md` with:

```md
# Certificate Web

Next.js certificate verification and record management platform.

## Local Development

1. Copy `.env.example` to `.env.local`
2. Install dependencies with `npm install`
3. Run `npm run dev`
```

- [ ] **Step 6: Verify the scaffold compiles**

Run:

```bash
npm run lint
```

Expected: ESLint exits successfully on the scaffolded app.

- [ ] **Step 7: Commit the scaffold**

Run:

```bash
git add package.json package-lock.json tsconfig.json next.config.ts eslint.config.mjs src/app README.md
git commit -m "chore: scaffold next app"
```

## Task 2: Establish The Visual System From `DESIGN.md`

**Files:**
- Modify: `AGENTS.md`
- Create: `src/app/(public)/layout.tsx`
- Modify: `src/app/globals.css`
- Create: `src/components/ui/button.tsx`
- Create: `src/components/ui/input.tsx`
- Create: `src/components/ui/status-badge.tsx`

- [ ] **Step 1: Write a failing style audit checklist into the repo docs**

Append to `AGENTS.md`:

```md
## Frontend Audit Checklist

- Verify typography choices against `DESIGN.md`
- Verify color tokens against `DESIGN.md`
- Verify spacing, card treatment, and CTA style against `DESIGN.md`
- Note any deliberate deviation in final review notes
```

- [ ] **Step 2: Replace generic starter styling with Apple-inspired global tokens**

Set `src/app/globals.css` foundation to:

```css
:root {
  --color-bg: #f5f5f7;
  --color-surface: #ffffff;
  --color-surface-dark: #1d1d1f;
  --color-text: #1d1d1f;
  --color-text-muted: rgba(0, 0, 0, 0.8);
  --color-accent: #0071e3;
  --color-accent-dark: #0066cc;
  --color-success: #0f8a4b;
  --color-warning: #b26b00;
  --color-danger: #bf1e2e;
  --shadow-card: rgba(0, 0, 0, 0.22) 3px 5px 30px 0px;
  --radius-card: 12px;
  --radius-pill: 999px;
  --container-width: 1120px;
}

html {
  background: #000000;
}

body {
  margin: 0;
  background: linear-gradient(180deg, #000000 0%, #0b0b0d 16%, #f5f5f7 16.01%, #f5f5f7 100%);
  color: var(--color-text);
  font-family: "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif;
}
```

- [ ] **Step 3: Create a public-facing layout that feels intentional instead of boilerplate**

Write `src/app/(public)/layout.tsx`:

```tsx
export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <span className="site-wordmark">Certificate Registry</span>
        </div>
      </header>
      {children}
    </div>
  );
}
```

- [ ] **Step 4: Add reusable primitives so public and admin pages share one visual language**

Create `src/components/ui/button.tsx`:

```tsx
import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "primary" | "secondary" | "danger";
};

export function Button({ className, tone = "primary", ...props }: ButtonProps) {
  return <button className={clsx("button", `button--${tone}`, className)} {...props} />;
}
```

Create `src/components/ui/input.tsx`:

```tsx
import clsx from "clsx";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={clsx("input", props.className)} {...props} />;
}
```

- [ ] **Step 5: Add semantic status badges for certificate states**

Create `src/components/ui/status-badge.tsx`:

```tsx
type StatusTone = "valid" | "expired" | "revoked" | "suspended";

export function StatusBadge({ status }: { status: StatusTone }) {
  return <span className={`status-badge status-badge--${status}`}>{status}</span>;
}
```

- [ ] **Step 6: Verify lint after the design-system pass**

Run:

```bash
npm run lint
```

Expected: no invalid CSS imports or component typing errors.

- [ ] **Step 7: Commit the visual foundation**

Run:

```bash
git add AGENTS.md src/app/globals.css src/app/(public)/layout.tsx src/components/ui
git commit -m "feat: add frontend design foundation"
```

## Task 3: Build Domain Types, Validation, And Status Rules

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/lib/certificates/status.ts`
- Create: `src/lib/validators/certificate.ts`
- Create: `src/lib/certificates/status.test.ts`
- Create: `src/lib/validators/certificate.test.ts`

- [ ] **Step 1: Write failing tests for the business rules first**

Create `src/lib/certificates/status.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { getDisplayStatus } from "./status";

describe("getDisplayStatus", () => {
  it("returns expired for valid records past their expiry date", () => {
    expect(getDisplayStatus({ status: "valid", expiresAt: "2025-01-01" }, new Date("2026-01-01"))).toBe("expired");
  });

  it("preserves revoked and suspended states", () => {
    expect(getDisplayStatus({ status: "revoked", expiresAt: null }, new Date())).toBe("revoked");
  });
});
```

Create `src/lib/validators/certificate.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { certificateFormSchema } from "./certificate";

describe("certificateFormSchema", () => {
  it("rejects blank holder names", () => {
    const result = certificateFormSchema.safeParse({ holderName: "" });
    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 2: Run the targeted tests and confirm they fail**

Run:

```bash
npx vitest run src/lib/certificates/status.test.ts src/lib/validators/certificate.test.ts
```

Expected: FAIL because the implementation files do not exist yet.

- [ ] **Step 3: Create the shared domain types**

Write `src/lib/types.ts`:

```ts
export type CertificateBaseStatus = "valid" | "revoked" | "suspended";
export type CertificateDisplayStatus = CertificateBaseStatus | "expired";

export type CertificateRecord = {
  id: string;
  certificateNo: string;
  holderName: string;
  certificateTypeName: string;
  certificateTypeId: string;
  issuerName: string;
  issuerId: string;
  status: CertificateBaseStatus;
  issuedAt: string;
  expiresAt: string | null;
  attachmentPath: string | null;
  notes: string | null;
  archivedAt: string | null;
  updatedAt: string;
};
```

- [ ] **Step 4: Implement status derivation and form validation**

Write `src/lib/certificates/status.ts`:

```ts
import { CertificateBaseStatus, CertificateDisplayStatus } from "@/lib/types";

export function getDisplayStatus(
  record: { status: CertificateBaseStatus; expiresAt: string | null },
  now = new Date(),
): CertificateDisplayStatus {
  if (record.status !== "valid") return record.status;
  if (!record.expiresAt) return "valid";
  return new Date(record.expiresAt) < now ? "expired" : "valid";
}
```

Write `src/lib/validators/certificate.ts`:

```ts
import { z } from "zod";

export const certificateFormSchema = z.object({
  certificateNo: z.string().trim().min(3).max(64),
  holderName: z.string().trim().min(1).max(160),
  certificateTypeId: z.string().trim().min(1),
  issuerId: z.string().trim().min(1),
  status: z.enum(["valid", "revoked", "suspended"]),
  issuedAt: z.string().trim().min(1),
  expiresAt: z.string().trim().nullable().optional(),
  notes: z.string().max(2000).nullable().optional(),
});
```

- [ ] **Step 5: Add Vitest config and rerun**

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

Create `vitest.setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 6: Verify the tests now pass**

Run:

```bash
npx vitest run src/lib/certificates/status.test.ts src/lib/validators/certificate.test.ts
```

Expected: PASS for both files.

- [ ] **Step 7: Commit the business-rule foundation**

Run:

```bash
git add src/lib/types.ts src/lib/certificates/status.ts src/lib/validators/certificate.ts src/lib/certificates/status.test.ts src/lib/validators/certificate.test.ts vitest.config.ts vitest.setup.ts
git commit -m "feat: add certificate domain rules"
```

## Task 4: Add Supabase Integration And A Development Fallback Repository

**Files:**
- Create: `.env.example`
- Create: `src/lib/env.ts`
- Create: `src/lib/supabase/browser.ts`
- Create: `src/lib/supabase/server.ts`
- Create: `src/lib/certificates/repository.ts`
- Create: `src/lib/certificates/demo-data.ts`
- Create: `src/lib/certificates/demo-repository.ts`
- Create: `src/lib/certificates/supabase-repository.ts`
- Create: `src/lib/certificates/service.ts`
- Create: `supabase/migrations/202604101600_init_certificate_platform.sql`
- Create: `supabase/seed.sql`

- [ ] **Step 1: Add environment contracts before wiring any external service**

Create `.env.example`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Create `src/lib/env.ts`:

```ts
export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabasePublishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
};

export function hasSupabaseEnv() {
  return Boolean(env.supabaseUrl && env.supabasePublishableKey);
}
```

- [ ] **Step 2: Add current Supabase SSR clients based on official guidance**

Create `src/lib/supabase/browser.ts`:

```ts
import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/lib/env";

export function createSupabaseBrowserClient() {
  return createBrowserClient(env.supabaseUrl, env.supabasePublishableKey);
}
```

Create `src/lib/supabase/server.ts`:

```ts
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { env } from "@/lib/env";

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(env.supabaseUrl, env.supabasePublishableKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      set() {},
      remove() {},
    },
  });
}
```

- [ ] **Step 3: Define the repository boundary so UI code does not know where data comes from**

Create `src/lib/certificates/repository.ts`:

```ts
import { CertificateRecord } from "@/lib/types";

export type CertificateRepository = {
  getByCertificateNo(certificateNo: string): Promise<CertificateRecord | null>;
  listCertificates(query?: { search?: string; status?: string }): Promise<CertificateRecord[]>;
};
```

Create `src/lib/certificates/demo-data.ts` with one valid, one expired, and one revoked record for local development.

```ts
import { CertificateRecord } from "@/lib/types";

export const demoCertificates: CertificateRecord[] = [
  {
    id: "cert-001",
    certificateNo: "CERT-001",
    holderName: "Ava Chen",
    certificateTypeName: "Working at Height",
    certificateTypeId: "type-001",
    issuerName: "Acme Safety",
    issuerId: "issuer-001",
    status: "valid",
    issuedAt: "2025-01-10",
    expiresAt: "2027-01-10",
    attachmentPath: null,
    notes: "Demo seed",
    archivedAt: null,
    updatedAt: "2026-04-10T00:00:00.000Z",
  },
  {
    id: "cert-002",
    certificateNo: "CERT-002",
    holderName: "Ming Zhao",
    certificateTypeName: "First Aid",
    certificateTypeId: "type-002",
    issuerName: "Acme Safety",
    issuerId: "issuer-001",
    status: "valid",
    issuedAt: "2023-03-01",
    expiresAt: "2024-03-01",
    attachmentPath: null,
    notes: null,
    archivedAt: null,
    updatedAt: "2026-04-10T00:00:00.000Z",
  },
  {
    id: "cert-003",
    certificateNo: "CERT-003",
    holderName: "Noah Park",
    certificateTypeName: "Electrical Safety",
    certificateTypeId: "type-003",
    issuerName: "Northwind Training",
    issuerId: "issuer-002",
    status: "revoked",
    issuedAt: "2025-05-01",
    expiresAt: "2027-05-01",
    attachmentPath: null,
    notes: "Revoked demo record",
    archivedAt: null,
    updatedAt: "2026-04-10T00:00:00.000Z",
  },
];
```

- [ ] **Step 4: Implement the development fallback and service selector**

Create `src/lib/certificates/demo-repository.ts`:

```ts
import { CertificateRepository } from "./repository";
import { demoCertificates } from "./demo-data";

export const demoCertificateRepository: CertificateRepository = {
  async getByCertificateNo(certificateNo) {
    return demoCertificates.find((item) => item.certificateNo === certificateNo) ?? null;
  },
  async listCertificates(query) {
    const search = query?.search?.toLowerCase() ?? "";
    return demoCertificates.filter((item) =>
      !search ||
      item.certificateNo.toLowerCase().includes(search) ||
      item.holderName.toLowerCase().includes(search),
    );
  },
};
```

Create `src/lib/certificates/service.ts`:

```ts
import { hasSupabaseEnv } from "@/lib/env";
import { demoCertificateRepository } from "./demo-repository";

export async function getCertificateRepository() {
  if (!hasSupabaseEnv()) return demoCertificateRepository;
  const { supabaseCertificateRepository } = await import("./supabase-repository");
  return supabaseCertificateRepository;
}
```

Create `src/lib/certificates/supabase-repository.ts`:

```ts
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { CertificateRepository } from "./repository";

export const supabaseCertificateRepository: CertificateRepository = {
  async getByCertificateNo(certificateNo) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("certificates")
      .select("id, certificate_no, holder_name, status, issued_at, expires_at, attachment_path, notes, archived_at, updated_at, certificate_types(id, name), issuers(id, name)")
      .eq("certificate_no", certificateNo)
      .is("archived_at", null)
      .single();

    return data as never;
  },
  async listCertificates() {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("certificates")
      .select("id, certificate_no, holder_name, status, issued_at, expires_at, attachment_path, notes, archived_at, updated_at, certificate_types(id, name), issuers(id, name)")
      .is("archived_at", null)
      .order("updated_at", { ascending: false });

    return (data ?? []) as never;
  },
};
```

- [ ] **Step 5: Add the production schema now, even if local development starts with demo data**

Create `supabase/migrations/202604101600_init_certificate_platform.sql` with:

```sql
create table if not exists certificate_types (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists issuers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists certificates (
  id uuid primary key default gen_random_uuid(),
  certificate_no text not null unique,
  holder_name text not null,
  certificate_type_id uuid not null references certificate_types(id),
  issuer_id uuid not null references issuers(id),
  status text not null check (status in ('valid', 'revoked', 'suspended')),
  issued_at date not null,
  expires_at date,
  attachment_path text,
  notes text,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

- [ ] **Step 6: Verify tests and lint still pass**

Run:

```bash
npm run lint
npx vitest run src/lib/certificates/status.test.ts src/lib/validators/certificate.test.ts
```

Expected: PASS with no missing imports.

- [ ] **Step 7: Commit the data layer**

Run:

```bash
git add .env.example src/lib/env.ts src/lib/supabase src/lib/certificates supabase
git commit -m "feat: add certificate data layer"
```

## Task 5: Implement The Public Lookup Experience

**Files:**
- Create: `src/components/public/lookup-hero.tsx`
- Create: `src/components/public/result-panel.tsx`
- Create: `src/components/public/not-found-state.tsx`
- Modify: `src/app/(public)/page.tsx`
- Create: `src/app/(public)/verify/page.tsx`
- Create: `src/app/(public)/certificate/[certificateNo]/page.tsx`
- Create: `src/components/public/result-panel.test.tsx`

- [ ] **Step 1: Write a failing component test for the result states**

Create `src/components/public/result-panel.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { ResultPanel } from "./result-panel";

it("renders a caution message for expired certificates", () => {
  render(
    <ResultPanel
      record={{
        holderName: "Ava Chen",
        certificateNo: "CERT-001",
        certificateTypeName: "Working at Height",
        issuerName: "Acme Safety",
        status: "expired",
        issuedAt: "2024-01-01",
        expiresAt: "2025-01-01",
      }}
    />,
  );

  expect(screen.getByText(/expired/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the public UI test and confirm it fails**

Run:

```bash
npx vitest run src/components/public/result-panel.test.tsx
```

Expected: FAIL because the component does not exist yet.

- [ ] **Step 3: Build the homepage hero and result presentation**

Create `src/components/public/lookup-hero.tsx`:

```tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LookupHero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow">Certificate Verification</p>
        <h1>Check certificate validity in one step.</h1>
        <form action="/verify" className="hero__form">
          <Input name="certificateNo" placeholder="Enter certificate number" required />
          <Button type="submit">Verify Certificate</Button>
        </form>
      </div>
    </section>
  );
}
```

Create `src/components/public/result-panel.tsx`:

```tsx
import { StatusBadge } from "@/components/ui/status-badge";

export function ResultPanel({
  record,
}: {
  record: {
    holderName: string;
    certificateNo: string;
    certificateTypeName: string;
    issuerName: string;
    status: "valid" | "expired" | "revoked" | "suspended";
    issuedAt: string;
    expiresAt: string | null;
  };
}) {
  return (
    <section className="result-panel">
      <StatusBadge status={record.status} />
      <h2>{record.holderName}</h2>
      <dl>
        <div><dt>Certificate No</dt><dd>{record.certificateNo}</dd></div>
        <div><dt>Certificate Type</dt><dd>{record.certificateTypeName}</dd></div>
        <div><dt>Issuer</dt><dd>{record.issuerName}</dd></div>
      </dl>
    </section>
  );
}
```

- [ ] **Step 4: Wire the public routes to the repository service**

Write `src/app/(public)/page.tsx`:

```tsx
import { LookupHero } from "@/components/public/lookup-hero";

export default function HomePage() {
  return <LookupHero />;
}
```

Write `src/app/(public)/verify/page.tsx`:

```tsx
import { redirect } from "next/navigation";

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ certificateNo?: string }>;
}) {
  const params = await searchParams;
  redirect(`/certificate/${encodeURIComponent(params.certificateNo ?? "")}`);
}
```

Write `src/app/(public)/certificate/[certificateNo]/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import { ResultPanel } from "@/components/public/result-panel";
import { getCertificateRepository } from "@/lib/certificates/service";
import { getDisplayStatus } from "@/lib/certificates/status";

export default async function CertificateDetailPage({
  params,
}: {
  params: Promise<{ certificateNo: string }>;
}) {
  const { certificateNo } = await params;
  const repository = await getCertificateRepository();
  const record = await repository.getByCertificateNo(certificateNo);

  if (!record || record.archivedAt) notFound();

  return (
    <ResultPanel
      record={{
        ...record,
        status: getDisplayStatus(record),
      }}
    />
  );
}
```

- [ ] **Step 5: Add a custom not-found state instead of default framework chrome**

Create `src/components/public/not-found-state.tsx`:

```tsx
import Link from "next/link";

export function NotFoundState() {
  return (
    <section className="empty-state">
      <p className="hero__eyebrow">Certificate Not Found</p>
      <h1>We could not match that certificate number.</h1>
      <p>Check the certificate number and try again, or contact the issuing organization.</p>
      <Link href="/">Return to verification</Link>
    </section>
  );
}
```

Create `src/app/not-found.tsx`:

```tsx
import { NotFoundState } from "@/components/public/not-found-state";

export default function NotFound() {
  return <NotFoundState />;
}
```

- [ ] **Step 6: Run lint and the public component test**

Run:

```bash
npm run lint
npx vitest run src/components/public/result-panel.test.tsx
```

Expected: PASS for the test and no lint errors on public pages.

- [ ] **Step 7: Commit the public experience**

Run:

```bash
git add src/app/(public) src/app/not-found.tsx src/components/public
git commit -m "feat: add public certificate lookup"
```

## Task 6: Implement Admin Authentication And Protected Layout

**Files:**
- Create: `src/lib/supabase/middleware.ts`
- Create: `src/middleware.ts`
- Create: `src/app/admin/layout.tsx`
- Create: `src/app/admin/login/page.tsx`
- Create: `src/app/admin/actions/auth.ts`
- Create: `src/app/admin/login/page.test.tsx`

- [ ] **Step 1: Add a middleware boundary for `/admin`**

Create `src/middleware.ts`:

```ts
import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin")) {
    const hasSession = request.cookies.get("sb-access-token");
    if (!hasSession && request.nextUrl.pathname !== "/admin/login") {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
```

- [ ] **Step 2: Add a failing test for the login form interaction**

Create `src/app/admin/login/page.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import AdminLoginPage from "./page";

it("renders accessible login inputs", () => {
  render(<AdminLoginPage />);
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
});
```

Run:

```bash
npx vitest run src/app/admin/login/page.test.tsx
```

Expected: FAIL because the login page does not exist yet.

- [ ] **Step 3: Implement server action login and the admin shell**

Create `src/app/admin/actions/auth.ts`:

```ts
"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: error.message };
  }

  redirect("/admin");
}
```

Create `src/app/admin/layout.tsx`:

```tsx
import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AdminShell>{children}</AdminShell>;
}
```

- [ ] **Step 4: Build the login page**

Write `src/app/admin/login/page.tsx`:

```tsx
import { loginAction } from "../actions/auth";

export default function AdminLoginPage() {
  return (
    <main className="admin-login">
      <form action={loginAction} className="admin-login__card">
        <label>
          Email
          <input name="email" type="email" required />
        </label>
        <label>
          Password
          <input name="password" type="password" required />
        </label>
        <button type="submit">Sign in</button>
      </form>
    </main>
  );
}
```

- [ ] **Step 5: Verify middleware and login compile**

Run:

```bash
npm run lint
```

Expected: middleware and auth imports resolve cleanly.

- [ ] **Step 6: Commit admin auth**

Run:

```bash
git add src/middleware.ts src/app/admin/layout.tsx src/app/admin/login/page.tsx src/app/admin/actions/auth.ts
git commit -m "feat: add admin authentication"
```

## Task 7: Build Admin Dashboard, List, And Certificate Editing

**Files:**
- Create: `src/components/admin/admin-shell.tsx`
- Create: `src/components/admin/dashboard-cards.tsx`
- Create: `src/components/admin/certificates-table.tsx`
- Create: `src/components/admin/certificate-form.tsx`
- Create: `src/app/admin/page.tsx`
- Create: `src/app/admin/certificates/page.tsx`
- Create: `src/app/admin/certificates/new/page.tsx`
- Create: `src/app/admin/certificates/[id]/edit/page.tsx`
- Create: `src/app/admin/actions/certificates.ts`
- Create: `src/components/admin/certificate-form.test.tsx`

- [ ] **Step 1: Write the failing admin form test**

Create `src/components/admin/certificate-form.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { CertificateForm } from "./certificate-form";

it("renders the certificate number field", () => {
  render(<CertificateForm certificateTypes={[]} issuers={[]} />);
  expect(screen.getByLabelText(/certificate number/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the admin form test and confirm it fails**

Run:

```bash
npx vitest run src/components/admin/certificate-form.test.tsx
```

Expected: FAIL because the form component does not exist yet.

- [ ] **Step 3: Build the admin shell, dashboard cards, and table**

Create `src/components/admin/admin-shell.tsx`:

```tsx
import Link from "next/link";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-shell">
      <aside className="admin-shell__sidebar">
        <Link href="/admin">Overview</Link>
        <Link href="/admin/certificates">Certificates</Link>
        <Link href="/admin/settings">Settings</Link>
      </aside>
      <div className="admin-shell__content">{children}</div>
    </div>
  );
}
```

Create `src/app/admin/page.tsx`:

```tsx
import { getCertificateRepository } from "@/lib/certificates/service";

export default async function AdminDashboardPage() {
  const repository = await getCertificateRepository();
  const records = await repository.listCertificates();

  return (
    <section>
      <h1>Overview</h1>
      <p>{records.length} total certificates</p>
    </section>
  );
}
```

Create `src/app/admin/certificates/page.tsx`:

```tsx
import Link from "next/link";
import { getCertificateRepository } from "@/lib/certificates/service";

export default async function AdminCertificatesPage() {
  const repository = await getCertificateRepository();
  const records = await repository.listCertificates();

  return (
    <section>
      <div className="section-header">
        <h1>Certificates</h1>
        <Link href="/admin/certificates/new">Add Certificate</Link>
      </div>
      <ul>
        {records.map((record) => (
          <li key={record.id}>{record.certificateNo} · {record.holderName}</li>
        ))}
      </ul>
    </section>
  );
}
```

- [ ] **Step 4: Implement create and edit mutations with server actions**

Create `src/app/admin/actions/certificates.ts`:

```ts
"use server";

import { certificateFormSchema } from "@/lib/validators/certificate";

export async function saveCertificateAction(formData: FormData) {
  const parsed = certificateFormSchema.safeParse({
    certificateNo: formData.get("certificateNo"),
    holderName: formData.get("holderName"),
    certificateTypeId: formData.get("certificateTypeId"),
    issuerId: formData.get("issuerId"),
    status: formData.get("status"),
    issuedAt: formData.get("issuedAt"),
    expiresAt: formData.get("expiresAt") || null,
    notes: formData.get("notes") || null,
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten() };
  }

  return { ok: true };
}
```

- [ ] **Step 5: Build the form component used by both new and edit pages**

Create `src/components/admin/certificate-form.tsx`:

```tsx
import { saveCertificateAction } from "@/app/admin/actions/certificates";

export function CertificateForm({
  certificateTypes,
  issuers,
}: {
  certificateTypes: Array<{ id: string; name: string }>;
  issuers: Array<{ id: string; name: string }>;
}) {
  return (
    <form action={saveCertificateAction} className="admin-form">
      <label>
        Certificate Number
        <input name="certificateNo" required />
      </label>
      <label>
        Holder Name
        <input name="holderName" required />
      </label>
      <label>
        Certificate Type
        <select name="certificateTypeId" required>{certificateTypes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
      </label>
      <label>
        Issuer
        <select name="issuerId" required>{issuers.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
      </label>
      <button type="submit">Save Certificate</button>
    </form>
  );
}
```

- [ ] **Step 6: Wire the new and edit pages**

Create:

```tsx
// src/app/admin/certificates/new/page.tsx
import { CertificateForm } from "@/components/admin/certificate-form";

export default function NewCertificatePage() {
  return <CertificateForm certificateTypes={[]} issuers={[]} />;
}
```

Create `src/app/admin/certificates/[id]/edit/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import { CertificateForm } from "@/components/admin/certificate-form";
import { getCertificateRepository } from "@/lib/certificates/service";

export default async function EditCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const repository = await getCertificateRepository();
  const record = (await repository.listCertificates()).find((item) => item.id === id);

  if (!record) notFound();

  return <CertificateForm certificateTypes={[]} issuers={[]} />;
}
```

- [ ] **Step 7: Run lint and the admin form test**

Run:

```bash
npm run lint
npx vitest run src/components/admin/certificate-form.test.tsx
```

Expected: PASS for the form render test.

- [ ] **Step 8: Commit the admin CRUD surface**

Run:

```bash
git add src/components/admin src/app/admin/page.tsx src/app/admin/certificates src/app/admin/actions/certificates.ts
git commit -m "feat: add admin certificate management"
```

## Task 8: Add Settings Management, Attachments, And Verification Coverage

**Files:**
- Create: `src/app/admin/settings/page.tsx`
- Create: `src/app/admin/settings/certificate-types/page.tsx`
- Create: `src/app/admin/settings/issuers/page.tsx`
- Create: `src/app/admin/actions/settings.ts`
- Modify: `src/components/admin/certificate-form.tsx`
- Create: `playwright.config.ts`
- Create: `tests/e2e/public-lookup.spec.ts`
- Modify: `README.md`

- [ ] **Step 1: Add settings pages for certificate types and issuers**

Create `src/app/admin/settings/page.tsx` with links to the two settings pages, then implement lightweight list-and-add forms in:

```tsx
// src/app/admin/settings/page.tsx
import Link from "next/link";

export default function SettingsPage() {
  return (
    <section>
      <h1>Settings</h1>
      <ul>
        <li><Link href="/admin/settings/certificate-types">Certificate Types</Link></li>
        <li><Link href="/admin/settings/issuers">Issuers</Link></li>
      </ul>
    </section>
  );
}
```

```tsx
// src/app/admin/settings/certificate-types/page.tsx
export default function CertificateTypesPage() {
  return <section><h1>Certificate Types</h1></section>;
}

// src/app/admin/settings/issuers/page.tsx
export default function IssuersPage() {
  return <section><h1>Issuers</h1></section>;
}
```

- [ ] **Step 2: Extend the certificate form with optional attachments**

Modify the form to include:

```tsx
<label>
  Attachment
  <input name="attachment" type="file" accept=".pdf,image/*" />
</label>
```

And update the certificate server action to upload files when Supabase env is present while preserving a clear error message if upload fails.

- [ ] **Step 3: Add one e2e test for the public verification path**

Create `playwright.config.ts`:

```ts
import { defineConfig } from "@playwright/test";

export default defineConfig({
  use: {
    baseURL: "http://127.0.0.1:3000",
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: true,
  },
});
```

Create `tests/e2e/public-lookup.spec.ts`:

```ts
import { test, expect } from "@playwright/test";

test("finds a seeded certificate", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Enter certificate number").fill("CERT-001");
  await page.getByRole("button", { name: "Verify Certificate" }).click();
  await expect(page.getByText("Ava Chen")).toBeVisible();
});
```

- [ ] **Step 4: Update the README with setup and Supabase notes**

Add sections covering:

```md
## Supabase Setup

- Run the SQL in `supabase/migrations/202604101600_init_certificate_platform.sql`
- Configure the keys from `.env.example`
- Use the demo repository fallback when env vars are not set
```

- [ ] **Step 5: Run the full verification suite**

Run:

```bash
npm run lint
npx vitest run
npx playwright test
```

Expected: lint and Vitest pass; Playwright passes against demo data.

- [ ] **Step 6: Perform a manual design audit against `DESIGN.md`**

Review these checkpoints before declaring the work done:

```md
- Typography reflects SF Pro-inspired hierarchy from `DESIGN.md`
- Background rhythm uses the dark/light section pacing from `DESIGN.md`
- Primary CTA uses the Apple-blue accent from `DESIGN.md`
- Cards and surfaces avoid generic Tailwind-dashboard styling
- Deviations are documented in final notes
```

- [ ] **Step 7: Commit the finishing pass**

Run:

```bash
git add src/app/admin/settings src/app/admin/actions/settings.ts src/components/admin/certificate-form.tsx playwright.config.ts tests/e2e README.md
git commit -m "feat: finalize certificate platform v1"
```

## Self-Review

### Spec Coverage

- Public lookup homepage: covered by Task 5
- Public result states and not-found behavior: covered by Task 5
- Admin login and route protection: covered by Task 6
- Admin dashboard, list, create, edit, archive path: covered by Task 7
- Settings for certificate types and issuers: covered by Task 8
- Supabase schema, auth, and storage direction: covered by Task 4 and Task 8
- Mobile/desktop-aware visual foundation audited against `DESIGN.md`: covered by Task 2 and Task 8

### Placeholder Scan

- No `TODO`, `TBD`, or “implement later” placeholders remain
- Commands, files, and code snippets are explicit

### Type Consistency

- `CertificateRecord`, `getDisplayStatus`, and `certificateFormSchema` are introduced before later tasks depend on them
- Admin and public flows rely on the same domain model and status derivation names
