import { notFound } from "next/navigation";
import { AgencyHome } from "@/components/public/agency-home";
import { getDailyMessage } from "@/lib/content/daily-message";
import { getFirebaseViewer } from "@/lib/firebase/session";
import { isLocale } from "@/lib/i18n/config";

type HomePageProps = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale) || locale !== "ht") notFound();
  const viewer = await getFirebaseViewer();

  return <AgencyHome dailyMessage={getDailyMessage()} displayName={viewer?.displayName ?? null} />;
}
