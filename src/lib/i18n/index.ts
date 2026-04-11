import { enMessages } from "./messages/en";
import { zhMessages } from "./messages/zh";
import { resolveLocale } from "./resolve-locale";
import type { Locale, Messages } from "./types";

const messagesByLocale: Record<Locale, Messages> = {
  en: enMessages,
  zh: zhMessages,
};

export function getMessages(locale: Locale): Messages {
  return messagesByLocale[locale];
}

export async function getServerI18n() {
  const locale = await resolveLocale();
  return {
    locale,
    messages: getMessages(locale),
  };
}
