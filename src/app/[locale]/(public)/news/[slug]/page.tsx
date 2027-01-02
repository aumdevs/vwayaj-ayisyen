import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { notFound } from "next/navigation";
import { SaveNewsButton } from "@/components/auth/save-news-button";
import { AdSlot } from "@/components/public/ad-slot";
import { getNewsArticle, NEWS_ARTICLES, newsCountryFlag } from "@/content/agency";
import { formatLocalizedDate } from "@/lib/i18n/dates";
import { localizedPath } from "@/lib/i18n/paths";
import { getFirebaseViewer } from "@/lib/firebase/session";
import { headers } from "next/headers";

type NewsArticlePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return NEWS_ARTICLES.map(({ slug }) => ({ slug }));
}

export default async function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { locale, slug } = await params;
  const article = getNewsArticle(slug);
  if (locale !== "ht" || !article) notFound();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const viewer = await getFirebaseViewer();
  const initialSaved = viewer?.savedArticleSlugs?.includes(slug) ?? false;
  // Other news to keep reading: same country first, then the newest ones.
  const moreArticles = [...NEWS_ARTICLES]
    .filter((other) => other.slug !== slug)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .sort((a, b) => Number(b.country === article.country) - Number(a.country === article.country))
    .slice(0, 4);

  return (
    <article className="news-article">
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: article.title,
            description: article.summary,
            image: [`https://vwayajayisyen.com${article.image}`],
            datePublished: article.publishedAt,
            dateModified: article.publishedAt,
            inLanguage: "ht",
            author: {
              "@type": "Person",
              name: "Bendjy",
              url: "https://vwayajayisyen.com/ht/about"
            },
            publisher: { "@id": "https://vwayajayisyen.com/#bendjy" },
            mainEntityOfPage: `https://vwayajayisyen.com/ht/news/${article.slug}`
          })
        }}
        nonce={nonce}
        type="application/ld+json"
      />
      <header className="news-article-hero">
        <Image alt={article.imageAlt} fill priority sizes="100vw" src={article.image} />
        <span aria-hidden="true" />
        <div className="shell">
          <Link
            aria-label="Retounen nan lis nouvèl yo"
            className="news-article-back"
            href={localizedPath("ht", "news")}
          >
            <ArrowLeft aria-hidden="true" size={24} /> Retounen
          </Link>
          <div className="news-article-meta">
            <span>
              <span aria-hidden="true">{newsCountryFlag(article.country)}</span> {article.country}
            </span>
            <time dateTime={article.publishedAt}>
              <CalendarDays aria-hidden="true" size={15} />
              {formatLocalizedDate(article.publishedAt, "ht")}
            </time>
          </div>
          <h1>{article.title}</h1>
          <p>{article.summary}</p>
        </div>
      </header>

      <div className="shell news-article-layout">
        <div className="news-article-body">
          {article.paragraphs.map((paragraph, index) => (
            <section key={paragraph}>
              {index === 0 ? <h2>Sa k pase</h2> : null}
              {index === 1 ? <h2>Sa sa vle di pou ou</h2> : null}
              {index === 2 ? <h2>Ki sa pou w fè kounye a</h2> : null}
              <p>{paragraph}</p>
            </section>
          ))}
          {article.points ? (
            <aside>
              <h2>Sonje twa bagay sa yo</h2>
              <ul>
                {article.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
        <AdSlot placement="article" />
        <p className="news-article-source">
          Kote nouvèl la soti:{" "}
          <a href={article.sourceUrl} rel="noreferrer" target="_blank">
            {article.sourceName ?? "paj ofisyèl la"}
          </a>
        </p>
        <nav className="news-article-actions" aria-label="Apre ou fin li">
          <SaveNewsButton initialSaved={initialSaved} signedIn={Boolean(viewer)} slug={slug} />
          <Link className="button button-quiet" href={localizedPath("ht", "news")}>
            <ArrowLeft aria-hidden="true" size={17} /> Tout nouvèl yo
          </Link>
        </nav>
        {moreArticles.length > 0 ? (
          <section aria-labelledby="news-more-title" className="news-more">
            <h2 id="news-more-title">Li lòt nouvèl</h2>
            <div className="news-more-grid">
              {moreArticles.map((other) => (
                <article className="news-more-card" data-country={other.country} key={other.slug}>
                  <Link
                    className="news-more-image"
                    href={localizedPath("ht", `news/${other.slug}`)}
                    tabIndex={-1}
                  >
                    <Image
                      alt={other.imageAlt}
                      fill
                      sizes="(max-width: 767px) 40vw, 20vw"
                      src={other.image}
                    />
                    <span aria-hidden="true" className="news-card-shade" />
                    <span className="news-card-country">
                      <span aria-hidden="true">{newsCountryFlag(other.country)}</span>{" "}
                      {other.country}
                    </span>
                  </Link>
                  <div className="news-more-copy">
                    <time dateTime={other.publishedAt}>
                      <CalendarDays aria-hidden="true" size={15} />
                      {formatLocalizedDate(other.publishedAt, "ht")}
                    </time>
                    <h3>
                      <Link href={localizedPath("ht", `news/${other.slug}`)}>{other.title}</Link>
                    </h3>
                    <span className="news-more-read">
                      Li nouvèl la <ArrowRight aria-hidden="true" size={17} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
