"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { hasSupabaseEnv } from "@/lib/env";
import { initialAdminActionState, type AdminActionState } from "@/lib/forms/action-state";
import { getMessages } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/resolve-locale";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const DEMO_ADMIN_COOKIE = "demo-admin-session";
const DEMO_ADMIN_EMAIL = "test@test.com";
const DEMO_ADMIN_PASSWORD = "123456";

export async function loginAction(
  _state: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const locale = await resolveLocale();
  const messages = getMessages(locale);
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!hasSupabaseEnv()) {
    if (email !== DEMO_ADMIN_EMAIL || password !== DEMO_ADMIN_PASSWORD) {
      return { error: messages.shared.errors.invalidCredentials };
    }

    const cookieStore = await cookies();
    cookieStore.set(DEMO_ADMIN_COOKIE, "1", {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/",
    });
    redirect("/admin");
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: messages.shared.errors.invalidCredentials };
  }

  redirect("/admin");

  return initialAdminActionState;
}

export async function logoutAction() {
  if (!hasSupabaseEnv()) {
    const cookieStore = await cookies();
    cookieStore.delete(DEMO_ADMIN_COOKIE);
    redirect("/admin/login");
  }

  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
