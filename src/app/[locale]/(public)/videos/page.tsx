import { notFound } from "next/navigation";
import { CommunityVideos } from "@/components/public/community-videos";

type VideosPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function VideosPage({ params }: VideosPageProps) {
  const { locale } = await params;
  if (locale !== "ht") notFound();
  return <CommunityVideos />;
}
