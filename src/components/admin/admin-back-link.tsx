import Link from "next/link";

export function AdminBackLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link className="button button--secondary admin-back-link" href={href}>
      {label}
    </Link>
  );
}
