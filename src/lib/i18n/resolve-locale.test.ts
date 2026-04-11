import { describe, expect, it } from "vitest";

import { detectLocale } from "./resolve-locale";

describe("detectLocale", () => {
  it("prefers the locale cookie over browser language", () => {
    expect(
      detectLocale({
        cookieLocale: "zh",
        acceptLanguage: "en-US,en;q=0.9",
      }),
    ).toBe("zh");
  });

  it("uses zh when browser language starts with zh", () => {
    expect(
      detectLocale({
        cookieLocale: null,
        acceptLanguage: "zh-CN,zh;q=0.9,en;q=0.8",
      }),
    ).toBe("zh");
  });

  it("falls back to en for unsupported languages", () => {
    expect(
      detectLocale({
        cookieLocale: null,
        acceptLanguage: "fr-FR,fr;q=0.9",
      }),
    ).toBe("en");
  });
});
