import Link from "next/link";

export function PaginationControls({
  nextHref,
  nextLabel,
  page,
  previousHref,
  previousLabel,
  totalPages,
}: {
  nextHref?: string;
  nextLabel: string;
  page: number;
  previousHref?: string;
  previousLabel: string;
  totalPages: number;
}) {
  return (
    <div className="pagination-controls">
      <span className="pagination-controls__summary">
        {page} / {totalPages}
      </span>
      <div className="pagination-controls__actions">
        {previousHref ? (
          <Link className="button button--secondary" href={previousHref}>
            {previousLabel}
          </Link>
        ) : (
          <span aria-disabled="true" className="button button--secondary button--disabled">
            {previousLabel}
          </span>
        )}
        {nextHref ? (
          <Link className="button button--secondary" href={nextHref}>
            {nextLabel}
          </Link>
        ) : (
          <span aria-disabled="true" className="button button--secondary button--disabled">
            {nextLabel}
          </span>
        )}
      </div>
    </div>
  );
}
