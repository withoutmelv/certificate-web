import type { CertificateRecord } from "@/lib/types";

import { getDisplayStatus } from "@/lib/certificates/status";
import type {
  CertificateListPageQuery,
  CertificateListQuery,
  CertificateRepository,
} from "./repository";
import { demoCertificates, demoCertificateTypes, demoIssuers } from "./demo-data";

const certificateStore = [...demoCertificates];

function getOptionName(
  options: Array<{ id: string; name: string }>,
  id: string,
  fallback: string,
) {
  return options.find((item) => item.id === id)?.name ?? fallback;
}

function isExpiringSoon(record: CertificateRecord) {
  if (!record.expiresAt) {
    return false;
  }

  const expires = new Date(record.expiresAt);
  const now = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(now.getDate() + 30);

  return expires >= now && expires <= thirtyDaysFromNow;
}

function sortRecords(records: CertificateRecord[], sort: CertificateListQuery["sort"]) {
  return [...records].sort((left, right) => {
    if (sort === "expiry_asc" || sort === "expiry_desc") {
      const leftTime = left.expiresAt
        ? new Date(left.expiresAt).getTime()
        : Number.MAX_SAFE_INTEGER;
      const rightTime = right.expiresAt
        ? new Date(right.expiresAt).getTime()
        : Number.MAX_SAFE_INTEGER;
      return sort === "expiry_asc" ? leftTime - rightTime : rightTime - leftTime;
    }

    return new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime();
  });
}

function filterRecords(query?: CertificateListQuery | CertificateListPageQuery) {
  const search = query?.search?.trim().toLowerCase() ?? "";
  const status = query?.status?.trim().toLowerCase();
  const windowMode =
    query && "window" in query ? query.window : undefined;

  return certificateStore.filter((item) => {
    const matchesSearch =
      !search ||
      item.certificateNo.toLowerCase().includes(search) ||
      item.holderName.toLowerCase().includes(search);
    const matchesStatus = !status || getDisplayStatus(item) === status;
    const isVisibleInAdminList = item.archivedAt === null;
    const matchesWindow =
      windowMode !== "expiring_soon" || isExpiringSoon(item);

    return isVisibleInAdminList && matchesSearch && matchesStatus && matchesWindow;
  });
}

export const demoCertificateRepository: CertificateRepository = {
  async getByCertificateNo(certificateNo) {
    return certificateStore.find((item) => item.certificateNo === certificateNo) ?? null;
  },
  async getById(id) {
    return certificateStore.find((item) => item.id === id) ?? null;
  },
  async listCertificates(query) {
    const sort = query?.sort ?? "updated_desc";
    return sortRecords(filterRecords(query), sort);
  },
  async listCertificatesPage(query) {
    const page = Math.max(query?.page ?? 1, 1);
    const pageSize = Math.max(query?.pageSize ?? 10, 1);
    const sort =
      query?.window === "expiring_soon" ? "expiry_asc" : query?.sort ?? "updated_desc";
    const filtered = sortRecords(filterRecords(query), sort);
    const total = filtered.length;
    const totalPages = total === 0 ? 0 : Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;

    return {
      records: filtered.slice(start, start + pageSize),
      total,
      page,
      pageSize,
      totalPages,
    };
  },
  async listCertificateTypes() {
    return demoCertificateTypes;
  },
  async listIssuers() {
    return demoIssuers;
  },
  async upsertCertificate(input) {
    const existingIndex = input.id
      ? certificateStore.findIndex((item) => item.id === input.id)
      : -1;
    const nextRecord: CertificateRecord = {
      id: input.id ?? crypto.randomUUID(),
      certificateNo: input.certificateNo,
      holderName: input.holderName,
      certificateTypeId: input.certificateTypeId,
      certificateTypeName: getOptionName(
        demoCertificateTypes,
        input.certificateTypeId,
        "Unknown Type",
      ),
      issuerId: input.issuerId,
      issuerName: getOptionName(demoIssuers, input.issuerId, "Unknown Issuer"),
      status: input.status,
      issuedAt: input.issuedAt,
      expiresAt: input.expiresAt ?? null,
      attachmentPath: input.attachmentPath ?? null,
      notes: input.notes ?? null,
      archivedAt: null,
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      certificateStore[existingIndex] = {
        ...certificateStore[existingIndex],
        ...nextRecord,
      };

      return certificateStore[existingIndex];
    }

    certificateStore.unshift(nextRecord);
    return nextRecord;
  },
  async updateCertificateStatus(id, status) {
    const existing = certificateStore.find((item) => item.id === id);

    if (!existing) {
      return null;
    }

    existing.status = status;
    existing.updatedAt = new Date().toISOString();
    return existing;
  },
  async archiveCertificate(id) {
    const existing = certificateStore.find((item) => item.id === id);
    if (!existing) {
      return;
    }

    existing.archivedAt = new Date().toISOString();
    existing.updatedAt = new Date().toISOString();
  },
  async createCertificateType(name) {
    const option = {
      id: crypto.randomUUID(),
      name,
    };
    demoCertificateTypes.push(option);
    return option;
  },
  async createIssuer(name) {
    const option = {
      id: crypto.randomUUID(),
      name,
    };
    demoIssuers.push(option);
    return option;
  },
};
