import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/public/ad-slot";
import { NEWS_ARTICLES } from "@/content/agency";
import { formatLocalizedDate } from "@/lib/i18n/dates";
import { localizedPath } from "@/lib/i18n/paths";

type NewsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ country?: string | string[] }>;
};

export default async function NewsPage({ params, searchParams }: NewsPageProps) {
  const { locale } = await params;
  if (locale !== "ht") notFound();
  const query = await searchParams;
  const requestedCountry = Array.isArray(query.country) ? undefined : query.country;
  const country =
    requestedCountry === "chile" ? "Chili" : requestedCountry === "brazil" ? "Brezil" : null;
  const articles = [...NEWS_ARTICLES]
    .filter((article) => !country || article.country === country)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <div className="news-experience">
      <header className="news-index-header">
        <div className="shell">
          <p className="news-header-badge">
            <Newspaper aria-hidden="true" size={18} /> Pou Ayisyen nan Chili ak Brezil
          </p>
          <h1>Nouvèl enpòtan</h1>
          <p>
            Men sa k ap pase ak Ayisyen Chili ak Brezil. Papye, travay, fanmi ak lavi chak jou. Nou
            esplike tout bagay klè, an kreyòl. Klike sou yon nouvèl pou w li l.
          </p>
          <div className="news-country-filters" aria-label="Chwazi peyi a">
            <Link aria-current={!country ? "page" : undefined} href={localizedPath("ht", "news")}>
              Tout
            </Link>
            <Link
              aria-current={country === "Chili" ? "page" : undefined}
              href={{ pathname: localizedPath("ht", "news"), query: { country: "chile" } }}
            >
              <span aria-hidden="true">🇨🇱</span> Chili
            </Link>
            <Link
              aria-current={country === "Brezil" ? "page" : undefined}
              href={{ pathname: localizedPath("ht", "news"), query: { country: "brazil" } }}
            >
              <span aria-hidden="true">🇧🇷</span> Brezil
            </Link>
          </div>
        </div>
      </header>

      <div className="shell news-index-main">
        <div className="news-list-head">
          <h2>
            {country === "Chili"
              ? "Nouvèl Chili yo"
              : country === "Brezil"
                ? "Nouvèl Brezil yo"
                : "Tout nouvèl yo"}
          </h2>
          <span>{articles.length} nouvèl</span>
        </div>
        {articles.length === 0 ? (
          <div className="news-empty">
            <p>Pa gen nouvèl pou peyi sa a kounye a.</p>
            <Link href={localizedPath("ht", "news")}>Gade tout nouvèl yo</Link>
          </div>
        ) : (
          <div className="news-card-grid">
            {articles.map((article, index) => (
              <article
                className={index === 0 ? "news-card news-card-featured" : "news-card"}
                data-country={article.country}
                key={article.slug}
              >
                <Link
                  className="news-card-image"
                  href={localizedPath("ht", `news/${article.slug}`)}
                  tabIndex={-1}
                >
                  <Image
                    alt={article.imageAlt}
                    fill
                    priority={index < 2}
                    sizes="(max-width: 767px) 100vw, 40vw"
                    src={article.image}
                  />
                  <span className="news-card-shade" aria-hidden="true" />
                  {index === 0 ? <span className="news-card-latest">Dènye nouvèl</span> : null}
                  <span className="news-card-country">
                    <span aria-hidden="true">{article.country === "Chili" ? "🇨🇱" : "🇧🇷"}</span>{" "}
                    {article.country}
                  </span>
                </Link>
                <div className="news-card-copy">
                  <div className="news-card-meta">
                    <time className="news-card-date" dateTime={article.publishedAt}>
                      <CalendarDays aria-hidden="true" size={17} />
                      {formatLocalizedDate(article.publishedAt, "ht")}
                    </time>
                    <span className="news-card-source">
                      Sous: {article.sourceName ?? "paj ofisyèl la"}
                    </span>
                  </div>
                  <h2>
                    <Link href={localizedPath("ht", `news/${article.slug}`)}>{article.title}</Link>
                  </h2>
                  <p>{article.summary}</p>
                  <span className="news-read-link">
                    Li nouvèl la <ArrowRight aria-hidden="true" size={19} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
        <AdSlot placement="news" />
      </div>
    </div>
  );
}
