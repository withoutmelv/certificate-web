import { NotFoundState } from "@/components/public/not-found-state";
import { getServerI18n } from "@/lib/i18n";

export default async function NotFound() {
  const { messages } = await getServerI18n();

  return <NotFoundState messages={messages.public.notFound} />;
}
