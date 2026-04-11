import { notFound } from "next/navigation";

import { AdminBackLink } from "@/components/admin/admin-back-link";
import { CertificateForm } from "@/components/admin/certificate-form";
import { getCertificateRepository } from "@/lib/certificates/service";
import { getServerI18n } from "@/lib/i18n";

export default async function EditCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { messages } = await getServerI18n();
  const repository = await getCertificateRepository();
  const [record, certificateTypes, issuers] = await Promise.all([
    repository.getById(id),
    repository.listCertificateTypes(),
    repository.listIssuers(),
  ]);

  if (!record) {
    notFound();
  }

  return (
    <section className="admin-page">
      <AdminBackLink href="/admin/certificates" label={messages.shared.actions.back} />
      <p className="hero__eyebrow">{messages.admin.certificates.editRecord}</p>
      <h1>{record.holderName}</h1>
      <CertificateForm
        certificateTypes={certificateTypes}
        issuers={issuers}
        initialRecord={record}
      />
    </section>
  );
}
