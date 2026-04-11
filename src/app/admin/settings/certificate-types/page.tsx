import { createCertificateTypeAction } from "@/app/admin/actions/settings";
import { AdminBackLink } from "@/components/admin/admin-back-link";
import { SettingsCreateForm } from "@/components/admin/settings-create-form";
import { SettingsList } from "@/components/admin/settings-list";
import { getCertificateRepository } from "@/lib/certificates/service";
import { getServerI18n } from "@/lib/i18n";

export default async function CertificateTypesPage() {
  const { messages } = await getServerI18n();
  const repository = await getCertificateRepository();
  const items = await repository.listCertificateTypes();

  return (
    <section className="admin-page">
      <AdminBackLink href="/admin/settings" label={messages.shared.actions.back} />
      <p className="hero__eyebrow">{messages.admin.settings.eyebrow}</p>
      <h1>{messages.admin.settings.certificateTypes}</h1>
      <SettingsCreateForm
        action={createCertificateTypeAction}
        buttonLabel={messages.admin.settings.addType}
        loadingLabel={messages.shared.actions.saving}
        placeholder={messages.admin.settings.typePlaceholder}
      />
      <SettingsList items={items} title={messages.admin.settings.availableTypes} />
    </section>
  );
}
