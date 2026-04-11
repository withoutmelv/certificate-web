import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getMessages } from "@/lib/i18n";
import { ResultPanel } from "./result-panel";

describe("ResultPanel", () => {
  it("renders a caution state for expired certificates", () => {
    const messages = getMessages("en");

    render(
      <ResultPanel
        messages={{
          public: messages.public.result,
          shared: messages.shared,
        }}
        record={{
          holderName: "Ava Chen",
          certificateNo: "CERT-001",
          certificateTypeName: "Working at Height",
          issuerName: "Acme Safety",
          status: "expired",
          issuedAt: "2024-01-01",
          expiresAt: "2025-01-01",
        }}
      />,
    );

    expect(screen.getByText(/expired/i)).toBeInTheDocument();
    expect(screen.getByText(/certificate no/i)).toBeInTheDocument();
  });
});
