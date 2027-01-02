import Link from "next/link";
import { LogoMark } from "@/components/brand/logo-mark";
import { BRAND } from "@/config/brand";
import { localizedPath } from "@/lib/i18n/paths";
import type { Locale } from "@/types/domain";

export function MobileBrandBar({ locale }: { locale: Locale }) {
  return (
    <header className="mobile-brand-bar">
      <Link className="mobile-brand-bar-link" href={localizedPath(locale)}>
        <LogoMark className="mobile-brand-bar-mark" />
        <span>
          <strong>{BRAND.name}</strong>
          <small>Gid vwayaj an kreyòl</small>
        </span>
      </Link>
      <Link className="mobile-brand-bar-help" href={localizedPath(locale, "contact")}>
        Mande èd
      </Link>
    </header>
  );
}
