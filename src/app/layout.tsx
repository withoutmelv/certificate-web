import type { Metadata } from "next";
import "./globals.css";
import { I18nProvider } from "@/components/providers/i18n-provider";
import { getMessages } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/resolve-locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale();
  const messages = getMessages(locale);

  return {
    title: messages.meta.appTitle,
    description: messages.meta.appDescription,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await resolveLocale();
  const messages = getMessages(locale);

  return (
    <html lang={locale}>
      <body>
        <I18nProvider locale={locale} messages={messages}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
