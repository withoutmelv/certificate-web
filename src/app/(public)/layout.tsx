import { Suspense } from "react";
import Link from "next/link";

import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { getMessages } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/resolve-locale";

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await resolveLocale();
  const messages = getMessages(locale);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <span className="site-wordmark">{messages.public.shell.wordmark}</span>
          <div className="site-header__actions">
            <Suspense fallback={null}>
              <LanguageSwitcher
                chineseLabel={messages.shared.language.chinese}
                currentLocale={locale}
                englishLabel={messages.shared.language.english}
                legendLabel={messages.shared.language.switchLabel}
              />
            </Suspense>
            <Link className="button button--primary site-header__login" href="/admin/login">
              {messages.shared.actions.signIn}
            </Link>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
