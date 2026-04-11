"use client";

import { usePathname, useSearchParams } from "next/navigation";

import { setLocaleAction } from "@/app/actions/locale";

export function LanguageSwitcher({
  currentLocale,
  englishLabel,
  chineseLabel,
  legendLabel,
}: {
  currentLocale: "en" | "zh";
  englishLabel: string;
  chineseLabel: string;
  legendLabel: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryString = searchParams?.toString() ?? "";
  const redirectTo = queryString ? `${pathname}?${queryString}` : pathname;

  return (
    <form action={setLocaleAction} className="language-switcher">
      <span className="sr-only">{legendLabel}</span>
      <input name="redirectTo" type="hidden" value={redirectTo} />
      <button
        className={`language-switcher__button ${
          currentLocale === "en" ? "language-switcher__button--active" : ""
        }`}
        name="locale"
        type="submit"
        value="en"
      >
        {englishLabel}
      </button>
      <button
        className={`language-switcher__button ${
          currentLocale === "zh" ? "language-switcher__button--active" : ""
        }`}
        name="locale"
        type="submit"
        value="zh"
      >
        {chineseLabel}
      </button>
    </form>
  );
}
