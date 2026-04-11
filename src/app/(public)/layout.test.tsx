import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/resolve-locale", () => ({
  resolveLocale: async () => "en",
}));

vi.mock("@/components/shared/language-switcher", () => ({
  LanguageSwitcher: () => <div>LanguageSwitcher</div>,
}));

import PublicLayout from "./layout";

describe("PublicLayout", () => {
  it("renders the admin login entry in the header", async () => {
    render(
      await PublicLayout({
        children: <div>Content</div>,
      }),
    );

    expect(screen.getByRole("link", { name: /sign in/i })).toHaveAttribute(
      "href",
      "/admin/login",
    );
  });
});
