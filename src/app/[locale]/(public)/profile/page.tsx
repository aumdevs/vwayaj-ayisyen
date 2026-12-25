import { notFound } from "next/navigation";
import { MobileProfile } from "@/components/auth/mobile-profile";
import { isFirebaseAccountsReady } from "@/lib/config/runtime";
import { getFirebaseViewer } from "@/lib/firebase/session";

type ProfilePageProps = { params: Promise<{ locale: string }> };

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { locale } = await params;
  if (locale !== "ht") notFound();
  const viewer = await getFirebaseViewer();
  const avatarUrl = viewer?.hasCustomAvatar ? "/api/profile/avatar" : (viewer?.photoUrl ?? null);

  return (
    <main className="mobile-profile-page">
      <MobileProfile
        accountsReady={isFirebaseAccountsReady()}
        avatarUrl={avatarUrl}
        viewer={viewer}
      />
    </main>
  );
}
