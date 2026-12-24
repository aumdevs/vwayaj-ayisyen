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
            Sa k ap pase ak Ayisyen k ap viv Chili ak Brezil: papye, travay, fanmi ak lavi chak jou.
            Nou eksplike l klè, an kreyòl.
          </p>
          <div className="news-country-filters" aria-label="Filtre nouvèl yo">
            <Link aria-current={!country ? "page" : undefined} href={localizedPath("ht", "news")}>
              TOUT
            </Link>
            <Link
              aria-current={country === "Chili" ? "page" : undefined}
              href={{ pathname: localizedPath("ht", "news"), query: { country: "chile" } }}
            >
              CHILI
            </Link>
            <Link
              aria-current={country === "Brezil" ? "page" : undefined}
              href={{ pathname: localizedPath("ht", "news"), query: { country: "brazil" } }}
            >
              BREZIL
            </Link>
          </div>
        </div>
      </header>

      <div className="shell news-index-main">
        <div className="news-card-grid">
          {articles.map((article, index) => (
            <article
              className={index === 0 ? "news-card news-card-featured" : "news-card"}
              data-country={article.country}
              key={article.slug}
            >
              <Link className="news-card-image" href={localizedPath("ht", `news/${article.slug}`)}>
                <Image
                  alt={article.imageAlt}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 767px) 100vw, 40vw"
                  src={article.image}
                />
              </Link>
              <div className="news-card-copy">
                <div>
                  <span>{article.country}</span>
                  {article.sourceName ? <span>{article.sourceName}</span> : null}
                  <time dateTime={article.publishedAt}>
                    <CalendarDays aria-hidden="true" size={14} />
                    {formatLocalizedDate(article.publishedAt, "ht")}
                  </time>
                </div>
                <h2>
                  <Link href={localizedPath("ht", `news/${article.slug}`)}>{article.title}</Link>
                </h2>
                <p>{article.summary}</p>
                <Link className="news-read-link" href={localizedPath("ht", `news/${article.slug}`)}>
                  Li nouvèl la <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <AdSlot placement="news" />
      </div>
    </div>
  );
}
