"use server";

import { redirect } from "next/navigation";

import { getCertificateRepository } from "@/lib/certificates/service";
import { initialAdminActionState, type AdminActionState } from "@/lib/forms/action-state";
import { getMessages } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/resolve-locale";

export async function createCertificateTypeAction(
  _state: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const locale = await resolveLocale();
  const messages = getMessages(locale);
  const name = String(formData.get("name") ?? "").trim();
  if (!name) {
    return { error: messages.shared.errors.nameRequired };
  }

  const repository = await getCertificateRepository();
  try {
    await repository.createCertificateType(name);
  } catch {
    return { error: messages.shared.errors.genericSave };
  }
  redirect("/admin/settings/certificate-types");

  return initialAdminActionState;
}

export async function createIssuerAction(
  _state: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const locale = await resolveLocale();
  const messages = getMessages(locale);
  const name = String(formData.get("name") ?? "").trim();
  if (!name) {
    return { error: messages.shared.errors.nameRequired };
  }

  const repository = await getCertificateRepository();
  try {
    await repository.createIssuer(name);
  } catch {
    return { error: messages.shared.errors.genericSave };
  }
  redirect("/admin/settings/issuers");

  return initialAdminActionState;
}
