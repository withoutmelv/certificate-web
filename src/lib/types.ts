export type CertificateBaseStatus = "valid" | "revoked" | "suspended";

export type CertificateDisplayStatus = CertificateBaseStatus | "expired";

export type CertificateRecord = {
  id: string;
  certificateNo: string;
  holderName: string;
  certificateTypeName: string;
  certificateTypeId: string;
  issuerName: string;
  issuerId: string;
  status: CertificateBaseStatus;
  issuedAt: string;
  expiresAt: string | null;
  attachmentPath: string | null;
  notes: string | null;
  archivedAt: string | null;
  updatedAt: string;
};

export type CertificateSelectOption = {
  id: string;
  name: string;
};

export type CertificateUpsertInput = {
  id?: string;
  certificateNo: string;
  holderName: string;
  certificateTypeId: string;
  issuerId: string;
  status: CertificateBaseStatus;
  issuedAt: string;
  expiresAt?: string | null;
  attachmentPath?: string | null;
  notes?: string | null;
};

export type PaginatedRecords<T> = {
  records: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
