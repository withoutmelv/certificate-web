import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getMessages } from "@/lib/i18n";
import { CertificatesTable } from "./certificates-table";

describe("CertificatesTable", () => {
  it("renders invalidate and delete actions instead of the old action set", () => {
    const messages = getMessages("en");

    render(
      <CertificatesTable
        messages={{
          admin: messages.admin.certificates,
          shared: messages.shared,
        }}
        records={[
          {
            id: "1",
            certificateNo: "CERT-001",
            holderName: "Ava Chen",
            certificateTypeId: "type-1",
            certificateTypeName: "Working at Height",
            issuerId: "issuer-1",
            issuerName: "Acme Safety",
            status: "valid",
            issuedAt: "2025-01-01",
            expiresAt: "2026-01-01",
            attachmentPath: null,
            notes: null,
            archivedAt: null,
            updatedAt: "2026-04-10T00:00:00.000Z",
          },
        ]}
        redirectTo="/admin/certificates"
      />,
    );

    expect(screen.getByRole("button", { name: /invalidate/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /delete/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /revoke/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /suspend/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /archive/i })).not.toBeInTheDocument();
  });
});
