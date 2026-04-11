import { PaginationControls } from "@/components/admin/pagination-controls";
import { DashboardCards } from "@/components/admin/dashboard-cards";
import { getDisplayStatus } from "@/lib/certificates/status";
import { getCertificateRepository } from "@/lib/certificates/service";
import { getServerI18n } from "@/lib/i18n";

const DASHBOARD_PAGE_SIZE = 10;

function parsePage(value?: string) {
  const page = Number.parseInt(value ?? "1", 10);
  return Number.isNaN(page) || page < 1 ? 1 : page;
}

function buildDashboardHref(recentPage: number, expiringPage: number) {
  const params = new URLSearchParams();

  if (recentPage > 1) {
    params.set("recentPage", String(recentPage));
  }

  if (expiringPage > 1) {
    params.set("expiringPage", String(expiringPage));
  }

  const queryString = params.toString();
  return queryString ? `/admin?${queryString}` : "/admin";
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams?: Promise<{
    recentPage?: string;
    expiringPage?: string;
  }>;
}) {
  const params = searchParams ? await searchParams : {};
  const { messages } = await getServerI18n();
  const repository = await getCertificateRepository();
  const recentPage = parsePage(params.recentPage);
  const expiringPage = parsePage(params.expiringPage);
  const [records, recentUpdatesPage, upcomingExpiriesPage] = await Promise.all([
    repository.listCertificates(),
    repository.listCertificatesPage({
      page: recentPage,
      pageSize: DASHBOARD_PAGE_SIZE,
      sort: "updated_desc",
    }),
    repository.listCertificatesPage({
      page: expiringPage,
      pageSize: DASHBOARD_PAGE_SIZE,
      sort: "expiry_asc",
      window: "expiring_soon",
    }),
  ]);
  const valid = records.filter((record) => getDisplayStatus(record) === "valid").length;
  const expiringSoon = records.filter((record) => {
    if (!record.expiresAt) {
      return false;
    }

    const expires = new Date(record.expiresAt);
    const now = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(now.getDate() + 30);

    return expires >= now && expires <= thirtyDaysFromNow;
  }).length;
  const flagged = records.filter((record) => record.status !== "valid").length;

  return (
    <section className="admin-page">
      <p className="hero__eyebrow">{messages.admin.dashboard.eyebrow}</p>
      <h1>{messages.admin.dashboard.title}</h1>
      <p className="admin-page__copy">{messages.admin.dashboard.description}</p>
      <DashboardCards
        expiringSoon={expiringSoon}
        flagged={flagged}
        labels={{
          total: messages.admin.dashboard.total,
          valid: messages.admin.dashboard.valid,
          expiringSoon: messages.admin.dashboard.expiringSoon,
          flagged: messages.admin.dashboard.flagged,
        }}
        total={records.length}
        valid={valid}
      />
      <div className="dashboard-panels">
        <section className="dashboard-panel">
          <p className="hero__eyebrow">{messages.admin.dashboard.recentlyUpdated}</p>
          <ul className="dashboard-list">
            {recentUpdatesPage.records.map((record) => (
              <li key={record.id}>
                <strong>{record.holderName}</strong>
                <span>{record.certificateNo}</span>
              </li>
            ))}
          </ul>
          <PaginationControls
            nextHref={
              recentPage < recentUpdatesPage.totalPages
                ? buildDashboardHref(recentPage + 1, expiringPage)
                : undefined
            }
            nextLabel={messages.shared.actions.next}
            page={recentUpdatesPage.page}
            previousHref={
              recentPage > 1
                ? buildDashboardHref(recentPage - 1, expiringPage)
                : undefined
            }
            previousLabel={messages.shared.actions.previous}
            totalPages={recentUpdatesPage.totalPages}
          />
        </section>
        <section className="dashboard-panel">
          <p className="hero__eyebrow">{messages.admin.dashboard.expiringSoon}</p>
          <ul className="dashboard-list">
            {upcomingExpiriesPage.records.length ? (
              upcomingExpiriesPage.records.map((record) => (
                <li key={record.id}>
                  <strong>{record.holderName}</strong>
                  <span>{record.expiresAt}</span>
                </li>
              ))
            ) : (
              <li className="dashboard-list__empty">
                {messages.admin.dashboard.noExpiringSoon}
              </li>
            )}
          </ul>
          <PaginationControls
            nextHref={
              expiringPage < upcomingExpiriesPage.totalPages
                ? buildDashboardHref(recentPage, expiringPage + 1)
                : undefined
            }
            nextLabel={messages.shared.actions.next}
            page={upcomingExpiriesPage.page}
            previousHref={
              expiringPage > 1
                ? buildDashboardHref(recentPage, expiringPage - 1)
                : undefined
            }
            previousLabel={messages.shared.actions.previous}
            totalPages={upcomingExpiriesPage.totalPages}
          />
        </section>
      </div>
    </section>
  );
}
