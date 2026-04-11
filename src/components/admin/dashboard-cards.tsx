type DashboardCardsProps = {
  total: number;
  valid: number;
  expiringSoon: number;
  flagged: number;
  labels: {
    total: string;
    valid: string;
    expiringSoon: string;
    flagged: string;
  };
};

export function DashboardCards({
  total,
  valid,
  expiringSoon,
  flagged,
  labels,
}: DashboardCardsProps) {
  return (
    <section className="dashboard-grid">
      <article className="dashboard-card">
        <span>{labels.total}</span>
        <strong>{total}</strong>
      </article>
      <article className="dashboard-card">
        <span>{labels.valid}</span>
        <strong>{valid}</strong>
      </article>
      <article className="dashboard-card">
        <span>{labels.expiringSoon}</span>
        <strong>{expiringSoon}</strong>
      </article>
      <article className="dashboard-card">
        <span>{labels.flagged}</span>
        <strong>{flagged}</strong>
      </article>
    </section>
  );
}
