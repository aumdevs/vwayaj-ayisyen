"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, House, Newspaper, Play } from "lucide-react";
import { localizedPath } from "@/lib/i18n/paths";
import type { Locale } from "@/types/domain";

const SECTIONS = [
  { key: "home", path: "", label: "Akèy", icon: House },
  { key: "news", path: "news", label: "Nouvèl", icon: Newspaper },
  { key: "videos", path: "videos", label: "Videyo", icon: Play },
  { key: "help", path: "contact", label: "Èd", icon: CircleHelp }
] as const;

export function PrimarySectionNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navigasyon prensipal" className="desktop-primary-nav">
      {SECTIONS.map(({ key, path, label, icon: Icon }) => {
        const href = localizedPath(locale, path);
        const current =
          key === "home" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link aria-current={current ? "page" : undefined} href={href} key={key}>
            <Icon aria-hidden="true" size={18} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
