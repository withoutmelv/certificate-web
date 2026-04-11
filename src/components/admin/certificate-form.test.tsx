import * as React from "react";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { I18nProvider } from "@/components/providers/i18n-provider";
import { getMessages } from "@/lib/i18n";
import { CertificateForm } from "./certificate-form";

let mockActionState = { error: null as string | null };

vi.mock("react", async () => {
  const actual = await vi.importActual<typeof React>("react");

  return {
    ...actual,
    useActionState: () => [mockActionState, vi.fn(), false] as const,
  };
});

describe("CertificateForm", () => {
  beforeEach(() => {
    mockActionState = { error: null };
  });

  it("renders the certificate number field", () => {
    render(
      <I18nProvider locale="en" messages={getMessages("en")}>
        <CertificateForm
          certificateTypes={[{ id: "type-1", name: "Working at Height" }]}
          issuers={[{ id: "issuer-1", name: "Acme Safety" }]}
          initialCertificateNo="CERT-ABCDEFGH"
        />
      </I18nProvider>,
    );

    expect(screen.getByLabelText(/certificate number/i)).toHaveValue("CERT-ABCDEFGH");
    expect(screen.getByLabelText(/holder name/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/attachment/i)).not.toBeInTheDocument();
  });

  it("shows an inline error message when save fails", () => {
    mockActionState = { error: "Certificate number already exists." };

    render(
      <I18nProvider locale="en" messages={getMessages("en")}>
        <CertificateForm
          certificateTypes={[{ id: "type-1", name: "Working at Height" }]}
          issuers={[{ id: "issuer-1", name: "Acme Safety" }]}
        />
      </I18nProvider>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      /certificate number already exists/i,
    );
  });
});
