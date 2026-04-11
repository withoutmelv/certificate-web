import { describe, expect, it } from "vitest";

import { getDisplayStatus } from "./status";

describe("getDisplayStatus", () => {
  it("returns expired for valid records past their expiry date", () => {
    expect(
      getDisplayStatus(
        { status: "valid", expiresAt: "2025-01-01" },
        new Date("2026-01-01"),
      ),
    ).toBe("expired");
  });

  it("preserves revoked and suspended states", () => {
    expect(
      getDisplayStatus(
        { status: "revoked", expiresAt: null },
        new Date("2026-01-01"),
      ),
    ).toBe("revoked");
    expect(
      getDisplayStatus(
        { status: "suspended", expiresAt: "2027-01-01" },
        new Date("2026-01-01"),
      ),
    ).toBe("suspended");
  });
});
