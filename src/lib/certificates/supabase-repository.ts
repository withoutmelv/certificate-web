import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getDisplayStatus } from "@/lib/certificates/status";
import type {
  CertificateRecord,
  CertificateSelectOption,
  CertificateUpsertInput,
  PaginatedRecords,
} from "@/lib/types";

import type {
  CertificateListPageQuery,
  CertificateRepository,
} from "./repository";

type SupabaseCertificateRow = {
  id: string;
  certificate_no: string;
  holder_name: string;
  status: CertificateRecord["status"];
  issued_at: string;
  expires_at: string | null;
  attachment_path: string | null;
  notes: string | null;
  archived_at: string | null;
  updated_at: string;
  certificate_types:
    | { id: string; name: string }
    | Array<{ id: string; name: string }>
    | null;
  issuers:
    | { id: string; name: string }
    | Array<{ id: string; name: string }>
    | null;
};

function pickRelation(
  relation: SupabaseCertificateRow["certificate_types"] | SupabaseCertificateRow["issuers"],
) {
  if (!relation) {
    return null;
  }

  return Array.isArray(relation) ? relation[0] ?? null : relation;
}

function mapRow(row: SupabaseCertificateRow): CertificateRecord {
  const certificateType = pickRelation(row.certificate_types);
  const issuer = pickRelation(row.issuers);

  return {
    id: row.id,
    certificateNo: row.certificate_no,
    holderName: row.holder_name,
    certificateTypeName: certificateType?.name ?? "Unknown Type",
    certificateTypeId: certificateType?.id ?? "",
    issuerName: issuer?.name ?? "Unknown Issuer",
    issuerId: issuer?.id ?? "",
    status: row.status,
    issuedAt: row.issued_at,
    expiresAt: row.expires_at,
    attachmentPath: row.attachment_path,
    notes: row.notes,
    archivedAt: row.archived_at,
    updatedAt: row.updated_at,
  };
}

export const supabaseCertificateRepository: CertificateRepository = {
  async getByCertificateNo(certificateNo) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("certificates")
      .select(
        "id, certificate_no, holder_name, status, issued_at, expires_at, attachment_path, notes, archived_at, updated_at, certificate_types(id, name), issuers(id, name)",
      )
      .eq("certificate_no", certificateNo)
      .is("archived_at", null)
      .maybeSingle();

    return data ? mapRow(data as SupabaseCertificateRow) : null;
  },
  async getById(id) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("certificates")
      .select(
        "id, certificate_no, holder_name, status, issued_at, expires_at, attachment_path, notes, archived_at, updated_at, certificate_types(id, name), issuers(id, name)",
      )
      .eq("id", id)
      .maybeSingle();

    return data ? mapRow(data as SupabaseCertificateRow) : null;
  },
  async listCertificates(query) {
    const supabase = await createSupabaseServerClient();
    const normalizedStatus = query?.status?.trim().toLowerCase();
    const sort = query?.sort ?? "updated_desc";
    let builder = supabase
      .from("certificates")
      .select(
        "id, certificate_no, holder_name, status, issued_at, expires_at, attachment_path, notes, archived_at, updated_at, certificate_types(id, name), issuers(id, name)",
      )
      .is("archived_at", null);

    if (normalizedStatus && normalizedStatus !== "expired") {
      builder = builder.eq("status", normalizedStatus);
    }

    if (normalizedStatus === "expired") {
      builder = builder.eq("status", "valid");
    }

    if (query?.search) {
      builder = builder.or(
        `certificate_no.ilike.%${query.search}%,holder_name.ilike.%${query.search}%`,
      );
    }

    const { data } = await builder;

    const records = (data ?? []).map((row) => mapRow(row as SupabaseCertificateRow));
    const filtered = normalizedStatus
      ? records.filter((record) => getDisplayStatus(record) === normalizedStatus)
      : records;

    return filtered.sort((left, right) => {
      if (sort === "expiry_asc" || sort === "expiry_desc") {
        const leftTime = left.expiresAt ? new Date(left.expiresAt).getTime() : Number.MAX_SAFE_INTEGER;
        const rightTime = right.expiresAt ? new Date(right.expiresAt).getTime() : Number.MAX_SAFE_INTEGER;
        return sort === "expiry_asc" ? leftTime - rightTime : rightTime - leftTime;
      }

      return new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime();
    });
  },
  async listCertificatesPage(query?: CertificateListPageQuery): Promise<PaginatedRecords<CertificateRecord>> {
    const page = Math.max(query?.page ?? 1, 1);
    const pageSize = Math.max(query?.pageSize ?? 10, 1);
    const baseRecords = await this.listCertificates({
      search: query?.search,
      status: query?.status,
      sort: query?.window === "expiring_soon" ? "expiry_asc" : query?.sort,
    });
    const records =
      query?.window === "expiring_soon"
        ? baseRecords.filter((record) => {
            if (!record.expiresAt) {
              return false;
            }

            const expires = new Date(record.expiresAt);
            const now = new Date();
            const thirtyDaysFromNow = new Date();
            thirtyDaysFromNow.setDate(now.getDate() + 30);

            return expires >= now && expires <= thirtyDaysFromNow;
          })
        : baseRecords;
    const total = records.length;
    const totalPages = total === 0 ? 0 : Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;

    return {
      records: records.slice(start, start + pageSize),
      total,
      page,
      pageSize,
      totalPages,
    };
  },
  async listCertificateTypes() {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("certificate_types")
      .select("id, name")
      .eq("active", true)
      .order("name");

    return (data ?? []) as CertificateSelectOption[];
  },
  async listIssuers() {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("issuers")
      .select("id, name")
      .eq("active", true)
      .order("name");

    return (data ?? []) as CertificateSelectOption[];
  },
  async upsertCertificate(input: CertificateUpsertInput) {
    const supabase = await createSupabaseServerClient();
    const payload = {
      id: input.id,
      certificate_no: input.certificateNo,
      holder_name: input.holderName,
      certificate_type_id: input.certificateTypeId,
      issuer_id: input.issuerId,
      status: input.status,
      issued_at: input.issuedAt,
      expires_at: input.expiresAt ?? null,
      attachment_path: input.attachmentPath ?? null,
      notes: input.notes ?? null,
    };

    const { data, error } = await supabase
      .from("certificates")
      .upsert(payload)
      .select(
        "id, certificate_no, holder_name, status, issued_at, expires_at, attachment_path, notes, archived_at, updated_at, certificate_types(id, name), issuers(id, name)",
      )
      .single();

    if (error) {
      throw error;
    }

    return mapRow(data as SupabaseCertificateRow);
  },
  async updateCertificateStatus(id, status) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("certificates")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select(
        "id, certificate_no, holder_name, status, issued_at, expires_at, attachment_path, notes, archived_at, updated_at, certificate_types(id, name), issuers(id, name)",
      )
      .maybeSingle();

    if (error) {
      throw error;
    }

    return data ? mapRow(data as SupabaseCertificateRow) : null;
  },
  async archiveCertificate(id) {
    const supabase = await createSupabaseServerClient();
    await supabase
      .from("certificates")
      .update({ archived_at: new Date().toISOString() })
      .eq("id", id);
  },
  async createCertificateType(name) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("certificate_types")
      .insert({ name, code: name.toLowerCase().replace(/\s+/g, "-") })
      .select("id, name")
      .single();

    if (error) {
      throw error;
    }

    return data as CertificateSelectOption;
  },
  async createIssuer(name) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("issuers")
      .insert({ name, code: name.toLowerCase().replace(/\s+/g, "-") })
      .select("id, name")
      .single();

    if (error) {
      throw error;
    }

    return data as CertificateSelectOption;
  },
};
