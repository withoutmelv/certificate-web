import { cookies, headers } from "next/headers";

import type { Locale } from "./types";

export function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) {
    return null;
  }

  const normalized = value.trim().toLowerCase();

  if (normalized === "en" || normalized.startsWith("en-")) {
    return "en";
  }

  if (normalized === "zh" || normalized.startsWith("zh-")) {
    return "zh";
  }

  return null;
}

export function detectLocale({
  cookieLocale,
  acceptLanguage,
}: {
  cookieLocale: string | null;
  acceptLanguage: string | null;
}): Locale {
  return (
    normalizeLocale(cookieLocale) ??
    normalizeLocale(acceptLanguage?.split(",")[0] ?? null) ??
    "en"
  );
}

export async function resolveLocale(): Promise<Locale> {
  try {
    const cookieStore = await cookies();
    const headerStore = await headers();

    return detectLocale({
      cookieLocale: cookieStore.get("locale")?.value ?? null,
      acceptLanguage: headerStore.get("accept-language"),
    });
  } catch {
    return "en";
  }
}
