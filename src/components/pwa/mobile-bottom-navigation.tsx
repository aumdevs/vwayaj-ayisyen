"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, House, Newspaper, Play } from "lucide-react";
import { localizedPath } from "@/lib/i18n/paths";
import type { Locale } from "@/types/domain";
import { useKeyboardOpen } from "@/components/pwa/app-experience";

export function MobileBottomNavigation({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const keyboardOpen = useKeyboardOpen();
  const items = [
    { href: localizedPath(locale), icon: House, label: "Akèy", key: "home" },
    { href: localizedPath(locale, "news"), icon: Newspaper, label: "Nouvèl", key: "news" },
    {
      href: `${localizedPath(locale)}#videyo` as ReturnType<typeof localizedPath>,
      icon: Play,
      label: "Videyo",
      key: "videos"
    },
    { href: localizedPath(locale, "contact"), icon: CircleHelp, label: "Èd", key: "help" }
  ] as const;

  if (keyboardOpen) return null;

  return (
    <nav className="mobile-bottom-navigation" aria-label="Navigasyon aplikasyon an">
      {items.map(({ href, icon: Icon, key, label }) => {
        const current =
          key === "home" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            aria-current={current ? "page" : undefined}
            data-nav-key={key}
            href={href}
            key={key}
          >
            <span aria-hidden="true">
              <Icon size={21} strokeWidth={2} />
            </span>
            <small>{label}</small>
          </Link>
        );
      })}
    </nav>
  );
}
