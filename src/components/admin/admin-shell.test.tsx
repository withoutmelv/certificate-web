import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const usePathname = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => usePathname(),
}));

vi.mock("@/components/shared/language-switcher", () => ({
  LanguageSwitcher: () => <div>LanguageSwitcher</div>,
}));

import { getMessages } from "@/lib/i18n";
import { AdminShell, shouldRenderAdminChrome } from "./admin-shell";

describe("AdminShell", () => {
  beforeEach(() => {
    usePathname.mockReturnValue("/admin");
  });

  it("renders navigation and sign out control", () => {
    render(
      <AdminShell locale="en" messages={getMessages("en")}>
        <div>Content</div>
      </AdminShell>,
    );

    expect(screen.getByRole("link", { name: /overview/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /back to home/i })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("button", { name: /sign out/i })).toBeInTheDocument();
  });

  it("treats the login route as a standalone page", () => {
    expect(shouldRenderAdminChrome("/admin/login")).toBe(false);
    expect(shouldRenderAdminChrome("/admin")).toBe(true);
  });
});
