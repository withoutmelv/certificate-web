type StatusTone = "valid" | "expired" | "revoked" | "suspended";

export function StatusBadge({
  status,
  label,
}: {
  status: StatusTone;
  label?: string;
}) {
  return (
    <span className={`status-badge status-badge--${status}`}>
      {label ?? status}
    </span>
  );
}
