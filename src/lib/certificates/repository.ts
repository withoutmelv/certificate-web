import type {
  CertificateRecord,
  CertificateSelectOption,
  CertificateUpsertInput,
  PaginatedRecords,
} from "@/lib/types";

export type CertificateListQuery = {
  search?: string;
  status?: string;
  sort?: "updated_desc" | "expiry_asc" | "expiry_desc";
};

export type CertificateListPageQuery = CertificateListQuery & {
  page?: number;
  pageSize?: number;
  window?: "all" | "expiring_soon";
};

export type CertificateRepository = {
  getByCertificateNo(certificateNo: string): Promise<CertificateRecord | null>;
  getById(id: string): Promise<CertificateRecord | null>;
  listCertificates(query?: CertificateListQuery): Promise<CertificateRecord[]>;
  listCertificatesPage(
    query?: CertificateListPageQuery,
  ): Promise<PaginatedRecords<CertificateRecord>>;
  listCertificateTypes(): Promise<CertificateSelectOption[]>;
  listIssuers(): Promise<CertificateSelectOption[]>;
  upsertCertificate(input: CertificateUpsertInput): Promise<CertificateRecord>;
  updateCertificateStatus(
    id: string,
    status: CertificateRecord["status"],
  ): Promise<CertificateRecord | null>;
  archiveCertificate(id: string): Promise<void>;
  createCertificateType(name: string): Promise<CertificateSelectOption>;
  createIssuer(name: string): Promise<CertificateSelectOption>;
};
