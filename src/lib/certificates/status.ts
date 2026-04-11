import type {
  CertificateBaseStatus,
  CertificateDisplayStatus,
} from "@/lib/types";

export function getDisplayStatus(
  record: { status: CertificateBaseStatus; expiresAt: string | null },
  now = new Date(),
): CertificateDisplayStatus {
  if (record.status !== "valid") {
    return record.status;
  }

  if (!record.expiresAt) {
    return "valid";
  }

  return new Date(record.expiresAt) < now ? "expired" : "valid";
}
