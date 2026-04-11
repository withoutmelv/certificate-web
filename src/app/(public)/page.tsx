import { LookupHero } from "@/components/public/lookup-hero";
import { getServerI18n } from "@/lib/i18n";

export default async function HomePage() {
  const { messages } = await getServerI18n();

  return <LookupHero messages={messages.public.home} />;
}
