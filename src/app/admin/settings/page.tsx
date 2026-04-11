import Link from "next/link";
import { getServerI18n } from "@/lib/i18n";

export default async function SettingsPage() {
  const { messages } = await getServerI18n();

  return (
    <section className="admin-page">
      <p className="hero__eyebrow">{messages.admin.settings.eyebrow}</p>
      <h1>{messages.admin.settings.description}</h1>
      <div className="settings-links">
        <Link className="button button--secondary" href="/admin/settings/certificate-types">
          {messages.admin.settings.certificateTypes}
        </Link>
        <Link className="button button--secondary" href="/admin/settings/issuers">
          {messages.admin.settings.issuers}
        </Link>
      </div>
    </section>
  );
}
