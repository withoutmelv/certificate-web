import { AdminShell } from "@/components/admin/admin-shell";
import { getMessages } from "@/lib/i18n";
import { resolveLocale } from "@/lib/i18n/resolve-locale";

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await resolveLocale();
  const messages = getMessages(locale);

  return (
    <AdminShell locale={locale} messages={messages}>
      {children}
    </AdminShell>
  );
}
