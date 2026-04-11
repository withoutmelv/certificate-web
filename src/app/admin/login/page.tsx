import { LoginForm } from "@/components/admin/login-form";
import { getServerI18n } from "@/lib/i18n";

export default async function AdminLoginPage() {
  await getServerI18n();

  return (
    <main className="admin-login">
      <LoginForm />
    </main>
  );
}
