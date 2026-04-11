import { beforeEach, describe, expect, it, vi } from "vitest";

const { redirect, upsertCertificate, createSupabaseServerClient } = vi.hoisted(() => ({
  redirect: vi.fn((path: string) => {
    throw new Error(`NEXT_REDIRECT:${path}`);
  }),
  upsertCertificate: vi.fn(),
  createSupabaseServerClient: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  redirect,
}));

vi.mock("@/lib/env", () => ({
  hasSupabaseEnv: () => true,
}));

vi.mock("@/lib/certificates/service", () => ({
  getCertificateRepository: async () => ({
    upsertCertificate,
  }),
}));

vi.mock("@/lib/i18n/resolve-locale", () => ({
  resolveLocale: async () => "en",
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient,
}));

import { saveCertificateAction } from "./certificates";

describe("saveCertificateAction", () => {
  beforeEach(() => {
    redirect.mockClear();
    upsertCertificate.mockReset();
    createSupabaseServerClient.mockReset();
    upsertCertificate.mockResolvedValue({
      id: "cert-100",
    });
    createSupabaseServerClient.mockResolvedValue({
      storage: {
        from: vi.fn(() => ({
          upload: vi.fn().mockResolvedValue({ error: null }),
        })),
      },
    });
  });

  it("saves certificates without uploading attachments to Supabase Storage", async () => {
    const formData = new FormData();
    formData.set("certificateNo", "CERT-100");
    formData.set("holderName", "Ava Chen");
    formData.set("certificateTypeId", "type-001");
    formData.set("issuerId", "issuer-001");
    formData.set("status", "valid");
    formData.set("issuedAt", "2026-04-11");
    formData.set("expiresAt", "");
    formData.set("notes", "No attachments");
    formData.set(
      "attachment",
      new File(["demo"], "proof.pdf", { type: "application/pdf" }),
    );

    await expect(saveCertificateAction({ error: null }, formData)).rejects.toThrow(
      "NEXT_REDIRECT:/admin/certificates",
    );

    expect(createSupabaseServerClient).not.toHaveBeenCalled();
    expect(upsertCertificate).toHaveBeenCalledTimes(1);
    expect(upsertCertificate.mock.calls[0][0]).not.toHaveProperty("attachmentPath");
  });
});
