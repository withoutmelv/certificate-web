import { notFound } from "next/navigation";

import { ResultPanel } from "@/components/public/result-panel";
import { getCertificateRepository } from "@/lib/certificates/service";
import { getDisplayStatus } from "@/lib/certificates/status";
import { getServerI18n } from "@/lib/i18n";

export default async function CertificateDetailPage({
  params,
}: {
  params: Promise<{ certificateNo: string }>;
}) {
  const { certificateNo } = await params;
  const { messages } = await getServerI18n();
  const repository = await getCertificateRepository();
  const record = await repository.getByCertificateNo(certificateNo);

  if (!record || record.archivedAt) {
    notFound();
  }

  return (
    <main className="result-page">
      <ResultPanel
        record={{
          holderName: record.holderName,
          certificateNo: record.certificateNo,
          certificateTypeName: record.certificateTypeName,
          issuerName: record.issuerName,
          status: getDisplayStatus(record),
          issuedAt: record.issuedAt,
          expiresAt: record.expiresAt,
        }}
        messages={{
          public: messages.public.result,
          shared: messages.shared,
        }}
      />
    </main>
  );
}
