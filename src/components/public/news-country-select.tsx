import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NEWS_COUNTRIES } from "@/content/agency";
import { localizedPath } from "@/lib/i18n/paths";

type NewsCountrySelectProps = {
  selectedCode: string | null;
};

export function NewsCountrySelect({ selectedCode }: NewsCountrySelectProps) {
  const selected = NEWS_COUNTRIES.find((item) => item.code === selectedCode) ?? null;

  return (
    <details className="news-country-select">
      <summary>
        <span className="news-country-select-copy">
          <span className="news-country-select-label">Chwazi peyi a</span>
          <span className="news-country-select-value">
            {selected ? (
              <>
                <span aria-hidden="true">{selected.flag}</span> {selected.label}
              </>
            ) : (
              "Tout"
            )}
          </span>
        </span>
        <ChevronDown aria-hidden="true" className="news-country-select-icon" size={26} />
      </summary>
      <ul>
        <li>
          <Link aria-current={!selected ? "page" : undefined} href={localizedPath("ht", "news")}>
            Tout
          </Link>
        </li>
        {NEWS_COUNTRIES.map((item) => (
          <li key={item.code}>
            <Link
              aria-current={selected?.code === item.code ? "page" : undefined}
              href={{ pathname: localizedPath("ht", "news"), query: { country: item.code } }}
            >
              <span aria-hidden="true">{item.flag}</span> {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
