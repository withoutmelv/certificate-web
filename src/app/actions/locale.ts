"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { LOCALE_COOKIE_NAME } from "@/lib/i18n/cookie";
import { normalizeLocale } from "@/lib/i18n/resolve-locale";

export async function setLocaleAction(formData: FormData) {
  const locale = normalizeLocale(String(formData.get("locale") ?? "")) ?? "en";
  const redirectTo = String(formData.get("redirectTo") ?? "").trim() || "/";
  const cookieStore = await cookies();

  cookieStore.set(LOCALE_COOKIE_NAME, locale, {
    httpOnly: false,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  redirect(redirectTo);
}
