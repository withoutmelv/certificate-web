import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/admin/certificate-form", () => ({
  CertificateForm: ({
    initialCertificateNo,
  }: {
    initialCertificateNo?: string;
  }) => (
    <div>
      <span>CertificateForm</span>
      <span>{initialCertificateNo}</span>
    </div>
  ),
}));

vi.mock("@/lib/certificates/service", () => ({
  getCertificateRepository: async () => ({
    listCertificateTypes: async () => [{ id: "type-1", name: "Working at Height" }],
    listIssuers: async () => [{ id: "issuer-1", name: "Acme Safety" }],
  }),
}));

vi.mock("@/lib/certificates/number", () => ({
  createCertificateNumber: () => "CERT-ABCDEFGH",
}));

import NewCertificatePage from "./page";

describe("NewCertificatePage", () => {
  it("prefills a generated certificate number and shows a back link", async () => {
    render(await NewCertificatePage());

    expect(screen.getByRole("link", { name: /back/i })).toHaveAttribute(
      "href",
      "/admin/certificates",
    );
    expect(screen.getByText("CERT-ABCDEFGH")).toBeInTheDocument();
  });
});
