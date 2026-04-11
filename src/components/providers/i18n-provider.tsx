"use client";

import { createContext, useContext } from "react";

import type { Locale, Messages } from "@/lib/i18n/types";

const I18nContext = createContext<{ locale: Locale; messages: Messages } | null>(
  null,
);

export function I18nProvider({
  children,
  locale,
  messages,
}: {
  children: React.ReactNode;
  locale: Locale;
  messages: Messages;
}) {
  return (
    <I18nContext.Provider value={{ locale, messages }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }

  return context;
}
