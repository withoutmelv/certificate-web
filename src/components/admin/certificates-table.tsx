import Link from "next/link";

import {
  archiveCertificateAction,
  updateCertificateStatusAction,
} from "@/app/admin/actions/certificates";
import { StatusBadge } from "@/components/ui/status-badge";
import { getDisplayStatus } from "@/lib/certificates/status";
import type { Messages } from "@/lib/i18n/types";
import type { CertificateRecord } from "@/lib/types";

export function CertificatesTable({
  records,
  redirectTo,
  messages,
}: {
  records: CertificateRecord[];
  redirectTo: string;
  messages: {
    admin: Messages["admin"]["certificates"];
    shared: Messages["shared"];
  };
}) {
  if (records.length === 0) {
    return (
      <section className="empty-card">
        <p className="hero__eyebrow">{messages.shared.errors.noResults}</p>
        <h2>{messages.admin.noResultsTitle}</h2>
        <p>{messages.admin.noResultsBody}</p>
      </section>
    );
  }

  return (
    <div className="table-shell">
      <table className="certificates-table">
        <thead>
          <tr>
            <th>{messages.shared.labels.certificateNo}</th>
            <th>{messages.shared.labels.holder}</th>
            <th>{messages.shared.labels.status}</th>
            <th>{messages.shared.labels.expiryDate}</th>
            <th>{messages.admin.actions}</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{record.certificateNo}</td>
              <td>{record.holderName}</td>
              <td>
                <StatusBadge
                  label={messages.shared.statuses[getDisplayStatus(record)]}
                  status={getDisplayStatus(record)}
                />
              </td>
              <td>{record.expiresAt ?? messages.shared.labels.noExpiry}</td>
              <td className="table-actions">
                <Link href={`/certificate/${record.certificateNo}`}>
                  {messages.shared.actions.view}
                </Link>
                <Link href={`/admin/certificates/${record.id}/edit`}>
                  {messages.shared.actions.edit}
                </Link>
                {record.status === "valid" || getDisplayStatus(record) === "expired" ? (
                  <InlineStatusForm
                    id={record.id}
                    label={messages.shared.actions.invalidate}
                    redirectTo={redirectTo}
                    status="revoked"
                  />
                ) : null}
                <form action={archiveCertificateAction}>
                  <input name="id" type="hidden" value={record.id} />
                  <input name="redirectTo" type="hidden" value={redirectTo} />
                  <button className="table-button" type="submit">
                    {messages.shared.actions.delete}
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InlineStatusForm({
  id,
  label,
  redirectTo,
  status,
}: {
  id: string;
  label: string;
  redirectTo: string;
  status: "valid" | "revoked" | "suspended";
}) {
  return (
    <form action={updateCertificateStatusAction}>
      <input name="id" type="hidden" value={id} />
      <input name="status" type="hidden" value={status} />
      <input name="redirectTo" type="hidden" value={redirectTo} />
      <button className="table-button" type="submit">
        {label}
      </button>
    </form>
  );
}
