import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const usePathname = vi.fn();
const useSearchParams = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => usePathname(),
  useSearchParams: () => useSearchParams(),
}));

import { LanguageSwitcher } from "./language-switcher";

describe("LanguageSwitcher", () => {
  beforeEach(() => {
    usePathname.mockReturnValue("/admin");
    useSearchParams.mockReturnValue(new URLSearchParams(""));
  });

  it("renders Chinese and English options", () => {
    render(
      <LanguageSwitcher
        chineseLabel="中文"
        currentLocale="en"
        englishLabel="English"
        legendLabel="Language"
      />,
    );

    expect(screen.getByRole("button", { name: /中文/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /english/i })).toBeInTheDocument();
  });
});
