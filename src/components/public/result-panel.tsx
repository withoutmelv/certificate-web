import { StatusBadge } from "@/components/ui/status-badge";
import type { Messages } from "@/lib/i18n/types";

type ResultRecord = {
  holderName: string;
  certificateNo: string;
  certificateTypeName: string;
  issuerName: string;
  status: "valid" | "expired" | "revoked" | "suspended";
  issuedAt: string;
  expiresAt: string | null;
};

export function ResultPanel({
  record,
  messages,
}: {
  record: ResultRecord;
  messages: {
    public: Messages["public"]["result"];
    shared: Messages["shared"];
  };
}) {
  return (
    <section className="result-panel">
      <div className="result-panel__header">
        <StatusBadge
          label={messages.shared.statuses[record.status]}
          status={record.status}
        />
        <h1>{record.holderName}</h1>
        <p className="result-panel__copy">{messages.public.intro}</p>
      </div>
      <dl className="result-grid">
        <div>
          <dt>{messages.shared.labels.certificateNo}</dt>
          <dd>{record.certificateNo}</dd>
        </div>
        <div>
          <dt>{messages.shared.labels.certificateType}</dt>
          <dd>{record.certificateTypeName}</dd>
        </div>
        <div>
          <dt>{messages.shared.labels.issuer}</dt>
          <dd>{record.issuerName}</dd>
        </div>
        <div>
          <dt>{messages.shared.labels.issuedDate}</dt>
          <dd>{record.issuedAt}</dd>
        </div>
        <div>
          <dt>{messages.shared.labels.expiryDate}</dt>
          <dd>{record.expiresAt ?? messages.shared.labels.noExpiry}</dd>
        </div>
      </dl>
    </section>
  );
}
