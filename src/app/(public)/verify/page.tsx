import { redirect } from "next/navigation";

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ certificateNo?: string }>;
}) {
  const params = await searchParams;
  const certificateNo = params.certificateNo?.trim();

  if (!certificateNo) {
    redirect("/");
  }

  redirect(`/certificate/${encodeURIComponent(certificateNo)}`);
}
