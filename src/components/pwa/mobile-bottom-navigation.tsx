"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CircleHelp, House, Newspaper, Play } from "lucide-react";
import { localizedPath } from "@/lib/i18n/paths";
import type { Locale } from "@/types/domain";
import { useKeyboardOpen } from "@/components/pwa/app-experience";

export function MobileBottomNavigation({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const keyboardOpen = useKeyboardOpen();
  // Optimistic feedback: the tapped tab lights up instantly, before the
  // new page arrives, so nobody taps twice thinking it did not work.
  const [pending, setPending] = useState<{ key: string; fromPath: string } | null>(null);
  const pendingKey = pending && pending.fromPath === pathname ? pending.key : null;
  const items = [
    { href: localizedPath(locale), icon: House, label: "Akèy", key: "home" },
    { href: localizedPath(locale, "news"), icon: Newspaper, label: "Nouvèl", key: "news" },
    { href: localizedPath(locale, "videos"), icon: Play, label: "Videyo", key: "videos" },
    { href: localizedPath(locale, "contact"), icon: CircleHelp, label: "Èd", key: "help" }
  ] as const;

  // Prefetch the four tab routes as soon as the bar mounts, so tapping
  // switches instantly instead of waiting on the server.
  useEffect(() => {
    const prefetchAll = () => {
      for (const item of items) router.prefetch(item.href);
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(prefetchAll, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(prefetchAll, 300);
    return () => window.clearTimeout(id);
    // items is rebuilt each render but its hrefs only depend on locale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, router]);

  if (keyboardOpen) return null;

  return (
    <nav className="mobile-bottom-navigation" aria-label="Navigasyon aplikasyon an">
      {items.map(({ href, icon: Icon, key, label }) => {
        const current =
          key === "home" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        const isPending = pendingKey === key && !current;
        return (
          <Link
            aria-current={current ? "page" : undefined}
            data-nav-key={key}
            data-pending={isPending ? "true" : undefined}
            href={href}
            key={key}
            onClick={() => {
              if (!current) setPending({ key, fromPath: pathname });
            }}
            prefetch={true}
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
