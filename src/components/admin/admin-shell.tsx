"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { logoutAction } from "@/app/admin/actions/auth";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import type { Locale, Messages } from "@/lib/i18n/types";

export function shouldRenderAdminChrome(pathname: string | null) {
  return pathname !== "/admin/login";
}

export function AdminShell({
  children,
  locale,
  messages,
}: {
  children: React.ReactNode;
  locale: Locale;
  messages: Messages;
}) {
  const pathname = usePathname();

  if (!shouldRenderAdminChrome(pathname)) {
    return <>{children}</>;
  }

  return (
    <div className="admin-shell">
      <aside className="admin-shell__sidebar">
        <div className="admin-shell__brand">{messages.public.shell.wordmark}</div>
        <nav className="admin-shell__nav">
          <Link href="/admin">{messages.admin.nav.overview}</Link>
          <Link href="/admin/certificates">{messages.admin.nav.certificates}</Link>
          <Link href="/admin/settings">{messages.admin.nav.settings}</Link>
          <Link href="/">{messages.shared.actions.backToHome}</Link>
        </nav>
        <Suspense fallback={null}>
          <LanguageSwitcher
            chineseLabel={messages.shared.language.chinese}
            currentLocale={locale}
            englishLabel={messages.shared.language.english}
            legendLabel={messages.shared.language.switchLabel}
          />
        </Suspense>
        <form action={logoutAction}>
          <button className="admin-shell__signout" type="submit">
            {messages.shared.actions.signOut}
          </button>
        </form>
      </aside>
      <div className="admin-shell__content">{children}</div>
    </div>
  );
}
