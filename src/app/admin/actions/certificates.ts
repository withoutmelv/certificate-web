"use server";

import { redirect } from "next/navigation";

import { hasSupabaseEnv } from "@/lib/env";
import { getCertificateRepository } from "@/lib/certificates/service";
import { initialAdminActionState, type AdminActionState } from "@/lib/forms/action-state";
import { getMessages } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/resolve-locale";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { certificateFormSchema } from "@/lib/validators/certificate";

export async function saveCertificateAction(
  _state: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const locale = await resolveLocale();
  const messages = getMessages(locale);
  const certificateId = String(formData.get("id") ?? "") || undefined;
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
    return { error: messages.shared.errors.genericSave };
  }

  const repository = await getCertificateRepository();
  const attachment = formData.get("attachment");
  let attachmentPath: string | null = null;

  if (attachment instanceof File && attachment.size > 0) {
    if (hasSupabaseEnv()) {
      const supabase = await createSupabaseServerClient();
      const fileExtension = attachment.name.split(".").pop() ?? "bin";
      const filePath = `certificates/${crypto.randomUUID()}.${fileExtension}`;
      const { error } = await supabase.storage
        .from("certificate-attachments")
        .upload(filePath, attachment, {
          upsert: false,
        });

      if (error) {
        return { error: messages.shared.errors.uploadFailed };
      }

      attachmentPath = filePath;
    } else {
      attachmentPath = attachment.name;
    }
  }

  try {
    await repository.upsertCertificate({
      id: certificateId,
      ...parsed.data,
      attachmentPath,
    });
  } catch (error) {
    const message =
      error instanceof Error &&
      /duplicate key|unique constraint|certificate_no/i.test(error.message)
        ? messages.shared.errors.duplicateCertificate
        : messages.shared.errors.genericSave;

    return { error: message };
  }

  redirect("/admin/certificates");

  return initialAdminActionState;
}

export async function archiveCertificateAction(formData: FormData) {
  const certificateId = String(formData.get("id") ?? "").trim();
  const redirectTo =
    String(formData.get("redirectTo") ?? "").trim() || "/admin/certificates";

  if (!certificateId) {
    redirect(redirectTo);
  }

  const repository = await getCertificateRepository();
  await repository.archiveCertificate(certificateId);

  redirect(redirectTo);
}

export async function updateCertificateStatusAction(formData: FormData) {
  const certificateId = String(formData.get("id") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim();
  const redirectTo =
    String(formData.get("redirectTo") ?? "").trim() || "/admin/certificates";

  if (
    !certificateId ||
    !["valid", "revoked", "suspended"].includes(status)
  ) {
    redirect(redirectTo);
  }

  const repository = await getCertificateRepository();
  await repository.updateCertificateStatus(
    certificateId,
    status as "valid" | "revoked" | "suspended",
  );

  redirect(redirectTo);
}
