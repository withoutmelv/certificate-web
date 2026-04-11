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
