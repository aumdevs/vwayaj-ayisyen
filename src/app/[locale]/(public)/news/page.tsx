import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/public/ad-slot";
import { NewsCountrySelect } from "@/components/public/news-country-select";
import { NEWS_ARTICLES, NEWS_COUNTRIES } from "@/content/agency";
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
  const selectedCountry = NEWS_COUNTRIES.find((item) => item.code === requestedCountry) ?? null;
  const country = selectedCountry?.label ?? null;
  const articles = [...NEWS_ARTICLES]
    .filter((article) => !country || article.country === country)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return (
    <div className="news-experience">
      <header className="news-index-header atelier-masthead news-masthead">
        <Image
          alt=""
          className="atelier-masthead-image"
          fill
          priority
          sizes="100vw"
          src="/images/editorial/onboarding-news.webp"
        />
        <span aria-hidden="true" className="atelier-masthead-shade" />
        <div className="shell atelier-masthead-copy">
          <p className="news-header-badge">
            <Newspaper aria-hidden="true" size={18} /> Pou Ayisyen nan peyi yo ye anpil la
          </p>
          <p className="news-masthead-kicker">Jounal Vwayaj Ayisyen</p>
          <h1>Nouvèl enpòtan</h1>
          <p className="news-masthead-rule" aria-hidden="true" />
          <p className="page-lede">
            Men sa k ap pase ak Ayisyen nan Chili, Brezil, Meksik, Etazini, Kanada, Frans ak
            Repiblik Dominikèn. Papye, travay, fanmi ak lavi chak jou. Nou esplike tout bagay klè,
            an kreyòl. Klike sou yon nouvèl pou w li l.
          </p>
          <div className="news-country-filters" aria-label="Chwazi peyi a">
            <Link aria-current={!country ? "page" : undefined} href={localizedPath("ht", "news")}>
              Tout
            </Link>
            {NEWS_COUNTRIES.map((item) => (
              <Link
                aria-current={country === item.label ? "page" : undefined}
                href={{ pathname: localizedPath("ht", "news"), query: { country: item.code } }}
                key={item.code}
              >
                <span aria-hidden="true">{item.flag}</span> {item.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <header className="news-mobile-header">
        <Image
          alt=""
          className="news-mobile-header-image"
          fill
          priority
          sizes="100vw"
          src="/images/editorial/onboarding-news.webp"
        />
        <span aria-hidden="true" className="news-mobile-header-shade" />
        <div className="shell news-mobile-header-copy">
          <h1>Nouvèl enpòtan</h1>
          <p>Jwenn nouvèl sou Ayisyen ki nan peyi etranje.</p>
          <NewsCountrySelect selectedCode={selectedCountry?.code ?? null} />
        </div>
      </header>

      <div className="shell news-index-main">
        <div className="news-list-head">
          <h2>{country ? `Nouvèl ${country} yo` : "Tout nouvèl yo"}</h2>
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
                    <span aria-hidden="true">
                      {NEWS_COUNTRIES.find((item) => item.label === article.country)?.flag}
                    </span>{" "}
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
