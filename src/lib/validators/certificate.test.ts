import { describe, expect, it } from "vitest";

import { certificateFormSchema } from "./certificate";

describe("certificateFormSchema", () => {
  it("rejects blank holder names", () => {
    const result = certificateFormSchema.safeParse({
      certificateNo: "CERT-001",
      holderName: "",
      certificateTypeId: "type-1",
      issuerId: "issuer-1",
      status: "valid",
      issuedAt: "2025-01-01",
      expiresAt: "2027-01-01",
      notes: null,
    });

    expect(result.success).toBe(false);
  });

  it("accepts a minimal valid certificate payload", () => {
    const result = certificateFormSchema.safeParse({
      certificateNo: "CERT-001",
      holderName: "Ava Chen",
      certificateTypeId: "type-1",
      issuerId: "issuer-1",
      status: "valid",
      issuedAt: "2025-01-01",
      expiresAt: "2027-01-01",
      notes: null,
    });

    expect(result.success).toBe(true);
  });
});
