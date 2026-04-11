import { describe, expect, it } from "vitest";

import { createCertificateNumber } from "./number";

describe("createCertificateNumber", () => {
  it("creates a readable certificate number with the expected prefix", () => {
    const value = createCertificateNumber();

    expect(value).toMatch(/^CERT-[A-Z0-9]{8}$/);
  });
});
