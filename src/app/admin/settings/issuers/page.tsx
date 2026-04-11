import { createIssuerAction } from "@/app/admin/actions/settings";
import { AdminBackLink } from "@/components/admin/admin-back-link";
import { SettingsCreateForm } from "@/components/admin/settings-create-form";
import { SettingsList } from "@/components/admin/settings-list";
import { getCertificateRepository } from "@/lib/certificates/service";
import { getServerI18n } from "@/lib/i18n";

export default async function IssuersPage() {
  const { messages } = await getServerI18n();
  const repository = await getCertificateRepository();
  const items = await repository.listIssuers();

  return (
    <section className="admin-page">
      <AdminBackLink href="/admin/settings" label={messages.shared.actions.back} />
      <p className="hero__eyebrow">{messages.admin.settings.eyebrow}</p>
      <h1>{messages.admin.settings.issuers}</h1>
      <SettingsCreateForm
        action={createIssuerAction}
        buttonLabel={messages.admin.settings.addIssuer}
        loadingLabel={messages.shared.actions.saving}
        placeholder={messages.admin.settings.issuerPlaceholder}
      />
      <SettingsList items={items} title={messages.admin.settings.availableIssuers} />
    </section>
  );
}
