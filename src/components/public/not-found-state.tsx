import Link from "next/link";
import type { Messages } from "@/lib/i18n/types";

export function NotFoundState({
  messages,
}: {
  messages: Messages["public"]["notFound"];
}) {
  return (
    <main className="result-page">
      <section className="empty-state">
        <p className="hero__eyebrow">{messages.eyebrow}</p>
        <h1>{messages.title}</h1>
        <p>{messages.body}</p>
        <ButtonLink href="/">{messages.action}</ButtonLink>
      </section>
    </main>
  );
}

function ButtonLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="button button--secondary" href={href}>
      {children}
    </Link>
  );
}
