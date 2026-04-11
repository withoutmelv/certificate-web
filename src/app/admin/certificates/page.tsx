import Link from "next/link";

import { PaginationControls } from "@/components/admin/pagination-controls";
import { CertificatesTable } from "@/components/admin/certificates-table";
import { getCertificateRepository } from "@/lib/certificates/service";
import { getServerI18n } from "@/lib/i18n";

const PAGE_SIZE = 10;

function parsePage(value?: string) {
  const page = Number.parseInt(value ?? "1", 10);
  return Number.isNaN(page) || page < 1 ? 1 : page;
}

function buildCertificatesHref(
  page: number,
  search?: string,
  status?: string,
  sort?: string,
) {
  const params = new URLSearchParams();

  if (search) {
    params.set("search", search);
  }

  if (status) {
    params.set("status", status);
  }

  if (sort) {
    params.set("sort", sort);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const queryString = params.toString();
  return queryString ? `/admin/certificates?${queryString}` : "/admin/certificates";
}

export default async function AdminCertificatesPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    status?: string;
    sort?: "updated_desc" | "expiry_asc" | "expiry_desc";
    page?: string;
  }>;
}) {
  const params = await searchParams;
  const { messages } = await getServerI18n();
  const search = params.search?.trim() ?? "";
  const status = params.status?.trim() ?? "";
  const sort = params.sort?.trim() ?? "updated_desc";
  const page = parsePage(params.page);
  const repository = await getCertificateRepository();
  const result = await repository.listCertificatesPage({
    search: search || undefined,
    status: status || undefined,
    sort: sort as "updated_desc" | "expiry_asc" | "expiry_desc",
    page,
    pageSize: PAGE_SIZE,
  });
  const redirectTo = buildCertificatesHref(
    page,
    search || undefined,
    status || undefined,
    sort || undefined,
  );

  return (
    <section className="admin-page">
      <div className="section-header">
        <div>
          <p className="hero__eyebrow">{messages.admin.certificates.eyebrow}</p>
          <h1>{messages.admin.certificates.title}</h1>
        </div>
        <Link className="button button--primary" href="/admin/certificates/new">
          {messages.admin.certificates.addCertificate}
        </Link>
      </div>
      <form className="admin-filter-form" method="get">
        <label className="admin-label admin-label--inline">
          <span>{messages.shared.labels.searchCertificates}</span>
          <input
            className="admin-input"
            defaultValue={search}
            name="search"
            placeholder={messages.shared.labels.searchCertificates}
          />
        </label>
        <label className="admin-label admin-label--inline">
          <span>{messages.shared.labels.filterByStatus}</span>
          <select className="admin-input" defaultValue={status} name="status">
            <option value="">{messages.admin.certificates.allStatuses}</option>
            <option value="valid">{messages.shared.statuses.valid}</option>
            <option value="expired">{messages.shared.statuses.expired}</option>
            <option value="revoked">{messages.shared.statuses.revoked}</option>
            <option value="suspended">{messages.shared.statuses.suspended}</option>
          </select>
        </label>
        <label className="admin-label admin-label--inline">
          <span>{messages.shared.labels.sortCertificates}</span>
          <select className="admin-input" defaultValue={sort} name="sort">
            <option value="updated_desc">{messages.admin.certificates.sortRecentlyUpdated}</option>
            <option value="expiry_asc">{messages.admin.certificates.sortExpirySoonest}</option>
            <option value="expiry_desc">{messages.admin.certificates.sortExpiryLatest}</option>
          </select>
        </label>
        <div className="admin-filter-form__actions">
          <button className="button button--secondary" type="submit">
            {messages.shared.actions.applyFilters}
          </button>
          <Link className="button button--secondary" href="/admin/certificates">
            {messages.shared.actions.reset}
          </Link>
        </div>
      </form>
      <CertificatesTable
        messages={{
          admin: messages.admin.certificates,
          shared: messages.shared,
        }}
        records={result.records}
        redirectTo={redirectTo}
      />
      <PaginationControls
        nextHref={
          page < result.totalPages
            ? buildCertificatesHref(
                page + 1,
                search || undefined,
                status || undefined,
                sort || undefined,
              )
            : undefined
        }
        nextLabel={messages.shared.actions.next}
        page={result.page}
        previousHref={
          page > 1
            ? buildCertificatesHref(
                page - 1,
                search || undefined,
                status || undefined,
                sort || undefined,
              )
            : undefined
        }
        previousLabel={messages.shared.actions.previous}
        totalPages={result.totalPages}
      />
    </section>
  );
}
