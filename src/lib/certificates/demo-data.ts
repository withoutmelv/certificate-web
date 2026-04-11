import type { CertificateRecord, CertificateSelectOption } from "@/lib/types";

export const demoCertificateTypes: CertificateSelectOption[] = [
  { id: "type-001", name: "Working at Height" },
  { id: "type-002", name: "First Aid" },
  { id: "type-003", name: "Electrical Safety" },
];

export const demoIssuers: CertificateSelectOption[] = [
  { id: "issuer-001", name: "Acme Safety" },
  { id: "issuer-002", name: "Northwind Training" },
];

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
