import { AdminBackLink } from "@/components/admin/admin-back-link";
import { CertificateForm } from "@/components/admin/certificate-form";
import { createCertificateNumber } from "@/lib/certificates/number";
import { getCertificateRepository } from "@/lib/certificates/service";
import { getServerI18n } from "@/lib/i18n";

export default async function NewCertificatePage() {
  const { messages } = await getServerI18n();
  const repository = await getCertificateRepository();
  const generatedCertificateNo = createCertificateNumber();
  const [certificateTypes, issuers] = await Promise.all([
    repository.listCertificateTypes(),
    repository.listIssuers(),
  ]);

  return (
    <section className="admin-page">
      <AdminBackLink href="/admin/certificates" label={messages.shared.actions.back} />
      <p className="hero__eyebrow">{messages.admin.certificates.newRecord}</p>
      <h1>{messages.admin.certificates.newTitle}</h1>
      <CertificateForm
        certificateTypes={certificateTypes}
        initialCertificateNo={generatedCertificateNo}
        issuers={issuers}
      />
    </section>
  );
}
