import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, Globe2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { localizedPath } from "@/lib/i18n/paths";
import { CountryCard } from "@/components/ui/country-card";
import { publicCopy } from "@/content/public-copy";
import { countries } from "@/lib/content/catalog";
import { isLocale } from "@/lib/i18n/config";

type CountriesPageProps = { params: Promise<{ locale: string }> };

export default async function CountriesPage({ params }: CountriesPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = publicCopy[locale];

  if (locale === "ht") {
    return (
      <main className="simple-page simple-countries">
        <header className="countries-masthead countries-masthead-photo">
          <Image
            alt=""
            className="countries-masthead-image"
            fill
            priority
            sizes="100vw"
            src="/images/editorial/onboarding-guidance.webp"
          />
          <span aria-hidden="true" className="countries-masthead-shade" />
          <div className="shell countries-masthead-copy">
            <p className="eyebrow">Gid peyi yo</p>
            <h1>Ki peyi ou vle ale?</h1>
            <p className="simple-page-intro">
              Klike sou Brezil oswa Chili. W ap wè papye, travay, kay ak sante. W ap wè paj ofisyèl
              yo tou.
            </p>
          </div>
        </header>
        <div className="countries-body">
          <div className="simple-country-buttons">
            <Link
              className="simple-country-button simple-country-brazil"
              href={localizedPath("ht", "countries/brazil")}
            >
              <Image
                alt=""
                className="simple-country-bg"
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                src="/images/editorial/country-brazil-rio.png"
              />
              <span aria-hidden="true" className="simple-country-shade" />
              <span className="simple-country-copy">
                <i aria-hidden="true">🇧🇷</i>
                <strong>BREZIL</strong>
                <small>Papye, travay, kay, sante</small>
              </span>
              <span aria-hidden="true" className="simple-country-arrow">
                <ArrowRight size={22} />
              </span>
            </Link>
            <Link
              className="simple-country-button simple-country-chile"
              href={localizedPath("ht", "countries/chile")}
            >
              <Image
                alt=""
                className="simple-country-bg"
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                src="/images/editorial/country-chile-santiago.png"
              />
              <span aria-hidden="true" className="simple-country-shade" />
              <span className="simple-country-copy">
                <i aria-hidden="true">🇨🇱</i>
                <strong>CHILI</strong>
                <small>Papye, travay, kay, sante</small>
              </span>
              <span aria-hidden="true" className="simple-country-arrow">
                <ArrowRight size={22} />
              </span>
            </Link>
          </div>
          <p className="simple-home-seal">
            <BadgeCheck aria-hidden="true" size={20} /> Enfòmasyon ofisyèl • nou pa pwomèt viza
          </p>
        </div>
      </main>
    );
  }

  return (
    <>
      <section className="country-index-hero">
        <div className="shell">
          <div>
            <p className="eyebrow">{copy.countries.kicker}</p>
            <h1>{copy.countries.title}</h1>
            <p className="page-lede">{copy.countries.body}</p>
          </div>
          <div className="country-index-badge" aria-hidden="true">
            <Globe2 size={44} />
            <strong>{countries.length}</strong>
            <span>{copy.home.countries}</span>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="shell">
          <div className="country-grid country-index-grid">
            {countries.map((country, index) => (
              <CountryCard
                actionLabel={copy.home.explore}
                country={country}
                key={country.code}
                locale={locale}
                preload={index < 2}
                sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 50vw"
                tags={copy.countries.cardTags}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
