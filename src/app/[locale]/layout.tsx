import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLocale } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/paths";
import { isPromotablePublicPath } from "@/config/launch-readiness";
import { isIndexingAllowed } from "@/lib/config/runtime";
import { BRAND } from "@/config/brand";
import { getCountry, isCountryCode } from "@/lib/content/catalog";
import { publicCopy } from "@/content/public-copy";
import { COUNTRY_MIGRATION_GUIDES } from "@/content/migration-guides";
import { getNewsArticle } from "@/content/agency";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return [{ locale: "ht" }];
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const pathname = (await headers()).get("x-pathname") ?? localizedPath(locale);
  const path = pathname.split("/").filter(Boolean).slice(1).join("/");
  const newsSlugForIndexing = path.match(/^news\/([a-z0-9-]+)$/)?.[1];
  const allowIndexing =
    isIndexingAllowed() &&
    isPromotablePublicPath(path, locale) &&
    (!newsSlugForIndexing || Boolean(getNewsArticle(newsSlugForIndexing)));
  const alternateLocales = ["ht"] as const;
  const canonicalLocale = "ht" as const;
  const copy = publicCopy[locale];
  const legalTitles = {
    terms: {
      ht: "Kondisyon itilizasyon",
      fr: "Conditions d’utilisation",
      es: "Condiciones de uso",
      pt: "Termos de uso",
      en: "Terms of use"
    },
    privacy: {
      ht: "Konfidansyalite",
      fr: "Confidentialité",
      es: "Privacidad",
      pt: "Privacidade",
      en: "Privacy"
    },
    security: {
      ht: "Sekirite",
      fr: "Sécurité",
      es: "Seguridad",
      pt: "Segurança",
      en: "Security"
    },
    payments: {
      ht: "Peman",
      fr: "Paiements",
      es: "Pagos",
      pt: "Pagamentos",
      en: "Payments"
    },
    cookies: { ht: "Cookies", fr: "Cookies", es: "Cookies", pt: "Cookies", en: "Cookies" }
  } as const;
  const legalDocument = path.startsWith("legal/") ? path.slice("legal/".length) : "";
  const legalTitle =
    legalDocument in legalTitles
      ? legalTitles[legalDocument as keyof typeof legalTitles][locale]
      : null;
  const countryPathSegment = path.match(/^countries\/([^/]+)$/)?.[1];
  const countryRecord =
    countryPathSegment && isCountryCode(countryPathSegment) ? getCountry(countryPathSegment) : null;
  const countryTitle = countryRecord?.name[locale] ?? null;
  const seoTitles: Record<string, string> = {
    "": "Vwayaj Ayisyen | Viaje haitiano a Brasil y Chile, enfòmasyon an kreyòl",
    news: "Nouvèl Ayisyen nan Chili ak Brezil | Noticias de haitianos",
    videos: "Videyo pou Ayisyen | Videos viaje haitiano Brasil y Chile",
    "travel/brazil": "Ale Brezil | Viajar a Brasil siendo haitiano, etap pa etap",
    "travel/chile": "Ale Chili | Viajar a Chile siendo haitiano, etap pa etap",
    "countries/brazil": "Viv nan Brezil | Haitianos en Brasil: dokiman, travay, kay",
    "countries/chile": "Viv nan Chili | Haitianos en Chile: dokiman, travay, kay",
    about: "Ki moun ki kreye Vwayaj Ayisyen | Bendjy",
    contact: "Èd ak kontak | Ayuda viaje haitiano",
    faq: "Kesyon moun poze souvan | Preguntas viaje haitiano"
  };
  const guideMatch = path.match(/^travel\/(brazil|chile)\/from\/(.+)$/);
  const newsSlug = path.match(/^news\/([a-z0-9-]+)$/)?.[1];
  const newsArticle = newsSlug ? getNewsArticle(newsSlug) : undefined;
  const title =
    newsArticle?.title ??
    seoTitles[path] ??
    (guideMatch
      ? `Soti ${guideMatch[2]} ale ${guideMatch[1] === "brazil" ? "Brezil" : "Chili"} | Gid Ayisyen etap pa etap`
      : path === ""
        ? BRAND.name
        : path === "countries"
          ? copy.navigation.countries
          : countryTitle
            ? countryTitle
            : path === "about"
              ? copy.navigation.about
              : path === "news" || path.startsWith("news/")
                ? "Nouvèl enpòtan"
                : path === "profile"
                  ? "Pwofil mwen"
                  : path === "contact"
                    ? copy.navigation.contact
                    : path === "faq"
                      ? "FAQ"
                      : (legalTitle ?? BRAND.name));
  const seoDescriptions: Record<string, string> = {
    "": "Vwayaj Ayisyen (viaje haitiano) se yon paj Bendjy, kreye pou bay Ayisyen enfòmasyon klè an kreyòl senp pou ale Brezil oswa Chili: dokiman, travay, kay, sante. Enfòmasyon sèlman, nou pa òganize vwayaj, nou pa pwomèt viza.",
    news: "Nouvèl resan sou Ayisyen nan Chili ak Brezil: imigrasyon, dokiman, travay ak kominote. Noticias de haitianos en Chile y Brasil, an kreyòl senp.",
    videos:
      "Videyo an kreyòl k ap ede Ayisyen konprann vwayaj pou Brezil ak Chili pi byen. Videos para haitianos que viajan a Brasil o Chile.",
    "travel/brazil":
      "Gid etap pa etap pou Ayisyen ale Brezil legalman: viza, dokiman, anbasad, danje eskwo. Viajar a Brasil siendo haitiano, información clara en criollo.",
    "travel/chile":
      "Gid etap pa etap pou Ayisyen ale Chili legalman: viza, dokiman, konsila, danje eskwo. Viajar a Chile siendo haitiano, información clara en criollo.",
    about:
      "Vwayaj Ayisyen se yon paj Bendjy kreye pou bay Ayisyen enfòmasyon vwayaj pou Brezil ak Chili sèlman. Nou pa òganize vwayaj, nou pa pwomèt viza."
  };
  const description =
    newsArticle?.summary ??
    seoDescriptions[path] ??
    (countryPathSegment && isCountryCode(countryPathSegment)
      ? COUNTRY_MIGRATION_GUIDES[countryPathSegment].summary[locale]
      : path === "about" || path === "contact"
        ? copy.footer.promise
        : BRAND.descriptions[locale]);
  const socialImages = newsArticle
    ? [{ url: newsArticle.image, alt: newsArticle.imageAlt }]
    : countryRecord
      ? [{ url: countryRecord.image, alt: countryRecord.imageAlt[locale] }]
      : [{ url: "/opengraph-image", width: 1200, height: 630, alt: BRAND.name }];
  return {
    title: { absolute: title.includes(BRAND.name) ? title : `${title} · ${BRAND.name}` },
    keywords: [
      "viaje haitiano",
      "vwayaj ayisyen",
      "haitianos en Brasil",
      "haitianos en Chile",
      "viajar a Brasil haitianos",
      "viajar a Chile haitianos",
      "noticias haitianos",
      "nouvèl ayisyen",
      "Ayisyen Brezil",
      "Ayisyen Chili"
    ],
    description,
    alternates: {
      canonical: localizedPath(canonicalLocale, path),
      languages: Object.fromEntries([
        ...alternateLocales.map((supportedLocale) => [
          supportedLocale,
          localizedPath(supportedLocale, path)
        ]),
        ["x-default", localizedPath("ht", path)]
      ])
    },
    robots: allowIndexing
      ? { index: true, follow: true }
      : { index: false, follow: true, noarchive: true },
    openGraph: newsArticle
      ? {
          type: "article",
          title,
          description,
          url: localizedPath(canonicalLocale, path),
          locale: "ht_HT",
          images: socialImages,
          publishedTime: newsArticle.publishedAt,
          authors: ["Bendjy"],
          section: newsArticle.country
        }
      : {
          type: "website",
          title,
          description,
          url: localizedPath(canonicalLocale, path),
          locale: { ht: "ht_HT", fr: "fr_FR", es: "es_ES", pt: "pt_BR", en: "en_US" }[locale],
          images: socialImages
        },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: socialImages
    }
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return children;
}
