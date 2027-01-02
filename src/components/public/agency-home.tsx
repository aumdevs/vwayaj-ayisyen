"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  ChevronDown,
  ExternalLink,
  FileText,
  HeartPulse,
  House,
  Info,
  MessageCircle
} from "lucide-react";
import { useState } from "react";
import {
  DESTINATION_COPY,
  getConsularHelp,
  NEWS_ARTICLES,
  NEWS_COUNTRIES,
  RESIDENCE_COUNTRIES,
  whatsappLabel,
  whatsappUrl,
  type AgencyDestination,
  type ResidenceCountryCode
} from "@/content/agency";
import { formatLocalizedDate } from "@/lib/i18n/dates";
import { localizedPath } from "@/lib/i18n/paths";

const LATEST_NEWS = [...NEWS_ARTICLES]
  .filter((article) => article.country === "Chili" || article.country === "Brezil")
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  .slice(0, 3);

const HOME_SECTIONS = [
  {
    href: "news",
    image: "/images/editorial/onboarding-news.webp",
    title: "Nouvèl",
    body: "Li sa k ap pase pou Ayisyen."
  },
  {
    href: "videos",
    image: "/images/editorial/hero-community.png",
    title: "Videyo",
    body: "Gade videyo ki ede ou konprann."
  },
  {
    href: "contact",
    image: "/images/editorial/onboarding-support.webp",
    title: "Èd",
    body: "Ekri nou sou WhatsApp oswa imèl."
  },
  {
    href: "countries",
    image: "/images/editorial/onboarding-guidance.webp",
    title: "Gid peyi yo",
    body: "Papye, travay, kay ak sante."
  }
] as const;

type AgencyHomeProps = {
  dailyMessage: string;
  displayName: string | null;
};

export function AgencyHome({ dailyMessage, displayName }: AgencyHomeProps) {
  const [destination, setDestination] = useState<AgencyDestination | null>(null);
  const [residence, setResidence] = useState<ResidenceCountryCode | "">("");
  const result = destination && residence ? getConsularHelp(destination, residence) : null;
  const destinationWhatsappUrl = destination ? whatsappUrl(destination) : null;

  return (
    <>
      <section className="desktop-agency-home" aria-labelledby="desktop-agency-title">
        <div className="desktop-agency-hero">
          <Image
            alt=""
            className="desktop-agency-hero-image"
            fill
            priority
            sizes="100vw"
            src="/images/editorial/hero-community.png"
          />
          <span aria-hidden="true" className="desktop-agency-hero-shade" />
          <div className="shell desktop-agency-copy">
            <p className="eyebrow">Jounal ak gid • 2026</p>
            <h1 id="desktop-agency-title">Byenvini sou Vwayaj Ayisyen</h1>
            <p>
              Ou vle ale Brezil oswa Chili? Isit la, nou esplike ou tout bagay dousman. Nou pale de
              papye, travay, kay ak sante. Nou pale an kreyòl senp.
            </p>
            <nav aria-label="Kote pou kòmanse" className="home-start-actions">
              <a className="button button-large" href="#desktop-destinations">
                Chwazi peyi ou vle ale a
              </a>
              <Link
                className="button button-secondary button-large"
                href={localizedPath("ht", "news")}
              >
                Li nouvèl yo
              </Link>
            </nav>
            <p className="simple-home-note">
              Sonje byen: nou bay enfòmasyon sèlman. Nou pa òganize vwayaj. Nou pa pwomèt viza. Se
              konsila a ki deside viza a.
            </p>
            <p className="simple-home-seal">
              <BadgeCheck aria-hidden="true" size={20} /> Gid serye an kreyòl • San pwomès viza
            </p>
          </div>
        </div>

        <div className="shell desktop-agency-grid">
          <div className="desktop-destination-choices" id="desktop-destinations">
            {(["chile", "brazil"] as const).map((code) => {
              const country = DESTINATION_COPY[code];
              return (
                <button
                  aria-pressed={destination === code}
                  className={`desktop-destination-choice desktop-destination-${code}`}
                  key={code}
                  onClick={() => {
                    setDestination(code);
                    setResidence("");
                  }}
                  type="button"
                >
                  <Image alt={country.imageAlt} fill priority sizes="36vw" src={country.image} />
                  <span aria-hidden="true" />
                  <strong>Mwen vle ale {country.name}</strong>
                  <ArrowRight aria-hidden="true" size={20} />
                </button>
              );
            })}
          </div>

          {destination ? (
            <section className="desktop-residence-panel" aria-labelledby="residence-title">
              <div>
                <p className="eyebrow">Etap 2</p>
                <h2 id="residence-title">Ki kote ou rete kounye a?</h2>
                <p>
                  Chwazi peyi kote ou rete a. N ap montre ou bon gid la. Si peyi ou a pa la, chwazi
                  « Lòt peyi ».
                </p>
              </div>
              <label className="agency-country-select">
                <span>Peyi kote ou rete a</span>
                <span>
                  <select
                    onChange={(event) =>
                      setResidence(event.target.value as ResidenceCountryCode | "")
                    }
                    value={residence}
                  >
                    <option value="">Klike la. Chwazi yon peyi.</option>
                    {RESIDENCE_COUNTRIES.filter((country) => country.code !== destination).map(
                      (country) => (
                        <option key={country.code} value={country.code}>
                          {country.label}
                        </option>
                      )
                    )}
                  </select>
                  <ChevronDown aria-hidden="true" size={18} />
                </span>
              </label>
            </section>
          ) : null}

          {destination && residence && result ? (
            <article className="desktop-agency-result" aria-live="polite">
              <div className="desktop-result-copy">
                <span className="desktop-result-number">2026</span>
                <div>
                  <p className="eyebrow">Gid ou a</p>
                  <h2>
                    Ou rete {RESIDENCE_COUNTRIES.find(({ code }) => code === residence)?.label} epi
                    ou vle ale {DESTINATION_COPY[destination].name}
                  </h2>
                  <p>
                    Premye, di poukisa ou vle vwayaje. Egzanp: vizit, fanmi, lekòl oswa travay.
                    Apre, gade si konsila a resevwa demann sa a. Prepare papye ou yo. Apre sa, pran
                    randevou a.
                  </p>
                  <h3>{result.title}</h3>
                  <p>{result.body}</p>
                </div>
              </div>
              <div className="desktop-result-actions">
                <a className="button" href={result.url} rel="noreferrer" target="_blank">
                  Fè demach la pou kont mwen <ExternalLink aria-hidden="true" size={18} />
                </a>
                {destinationWhatsappUrl ? (
                  <a
                    className="button button-whatsapp"
                    href={destinationWhatsappUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {whatsappLabel(destination)} <MessageCircle aria-hidden="true" size={18} />
                  </a>
                ) : null}
              </div>
            </article>
          ) : null}

          <nav aria-label="Chwazi yon seksyon" className="home-section-cards home-section-posters">
            {HOME_SECTIONS.map((section) => (
              <Link href={localizedPath("ht", section.href)} key={section.href}>
                <span className="home-poster-image">
                  <Image alt="" fill sizes="(max-width: 1100px) 50vw, 22vw" src={section.image} />
                </span>
                <strong>{section.title}</strong>
                <span>{section.body}</span>
              </Link>
            ))}
          </nav>
        </div>

        <section className="home-process" aria-labelledby="home-process-title">
          <div className="shell">
            <p className="eyebrow">Kijan sa mache</p>
            <h2 id="home-process-title">Twa etap senp</h2>
            <ol className="home-process-list">
              <li>
                <span>1</span>
                <strong>Chwazi peyi a</strong>
                <p>Klike sou Chili oswa Brezil. Se premye bagay pou fè.</p>
              </li>
              <li>
                <span>2</span>
                <strong>Di kote ou rete</strong>
                <p>Chwazi peyi kote ou ap viv kounye a. Gid la ap suiv sitiyasyon ou.</p>
              </li>
              <li>
                <span>3</span>
                <strong>Li gid la dousman</strong>
                <p>Gade papye, travay, kay ak sante. Verifye paj ofisyèl yo anvan ou aji.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="home-news-strip" aria-labelledby="home-news-title">
          <div className="shell">
            <div className="home-news-head">
              <div>
                <p className="eyebrow">Jounal Vwayaj Ayisyen</p>
                <h2 id="home-news-title">Dènye nouvèl</h2>
              </div>
              <Link className="button button-secondary" href={localizedPath("ht", "news")}>
                Li tout nouvèl yo
              </Link>
            </div>
            <div className="home-news-grid">
              {LATEST_NEWS.map((article, index) => (
                <article
                  className={
                    index === 0 ? "home-news-card home-news-card-featured" : "home-news-card"
                  }
                  key={article.slug}
                >
                  <Link
                    className="home-news-image"
                    href={localizedPath("ht", `news/${article.slug}`)}
                    tabIndex={-1}
                  >
                    <Image
                      alt={article.imageAlt}
                      fill
                      sizes={index === 0 ? "(max-width: 1100px) 100vw, 58vw" : "28vw"}
                      src={article.image}
                    />
                  </Link>
                  <div className="home-news-copy">
                    <p>
                      <span aria-hidden="true">
                        {NEWS_COUNTRIES.find((item) => item.label === article.country)?.flag}
                      </span>{" "}
                      {article.country} • {formatLocalizedDate(article.publishedAt, "ht")}
                    </p>
                    <h3>
                      <Link href={localizedPath("ht", `news/${article.slug}`)}>
                        {article.title}
                      </Link>
                    </h3>
                    {index === 0 ? <p>{article.summary}</p> : null}
                    <Link
                      className="news-read-link"
                      href={localizedPath("ht", `news/${article.slug}`)}
                    >
                      Li nouvèl la <ArrowRight aria-hidden="true" size={18} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-help-band" aria-labelledby="home-help-title">
          <div className="shell home-help-inner">
            <div>
              <p className="eyebrow">Èd an kreyòl</p>
              <h2 id="home-help-title">Ou bezwen èd?</h2>
              <p>
                Ekri nou. N ap reponn ou an kreyòl senp. Nou pa vann viza. Nou pa òganize vwayaj.
              </p>
            </div>
            <div className="home-help-actions">
              <Link className="button button-large" href={localizedPath("ht", "contact")}>
                Mande èd kounye a
              </Link>
              <Link
                className="button button-secondary button-large"
                href={localizedPath("ht", "faq")}
              >
                Li kesyon yo poze souvan
              </Link>
            </div>
          </div>
        </section>
      </section>

      <section className="simple-home" aria-labelledby="mobile-home-title">
        <div className="simple-home-hero simple-home-hero-photo">
          <Image
            alt="Yon fanmi ayisyèn k ap prepare vwayaj li ansanm"
            className="simple-home-hero-image"
            fill
            priority
            sizes="100vw"
            src="/images/editorial/mobile-agency-hero.png"
          />
          <span aria-hidden="true" className="simple-home-hero-shade" />
          <div className="simple-home-hero-copy">
            <p className="simple-home-kicker">Pou Ayisyen • An kreyòl senp</p>
            {displayName ? (
              <p className="simple-home-greeting">
                Bonjou, {displayName}. {dailyMessage}
              </p>
            ) : null}
            <h1 id="mobile-home-title">Byenvini sou Vwayaj Ayisyen</h1>
            <p className="simple-home-intro">
              Ou vle ale Brezil oswa Chili? Isit la, nou esplike ou tout bagay dousman. Nou pale an
              kreyòl senp.
            </p>
            <nav aria-label="Kote pou kòmanse" className="home-start-actions">
              <a className="button button-large" href="#simple-step-country">
                Chwazi peyi ou vle ale a
              </a>
            </nav>
            <p className="simple-home-seal">
              <BadgeCheck aria-hidden="true" size={20} /> Gid serye an kreyòl • San pwomès viza
            </p>
          </div>
        </div>

        <div className="simple-home-body">
          <section aria-labelledby="simple-step-country">
            <div className="simple-step-head">
              <span aria-hidden="true" className="simple-step-number">
                1
              </span>
              <div>
                <h2 id="simple-step-country">Ki peyi ou vle ale?</h2>
                <p>Klike sou peyi a.</p>
              </div>
            </div>
            <div className="simple-country-buttons">
              <Link
                className="simple-country-button simple-country-brazil"
                href={localizedPath("ht", "travel/brazil")}
              >
                <Image
                  alt=""
                  className="simple-country-bg"
                  fill
                  sizes="(max-width: 767px) 100vw, 480px"
                  src="/images/editorial/country-brazil-rio.png"
                />
                <span aria-hidden="true" className="simple-country-shade" />
                <span className="simple-country-copy">
                  <i aria-hidden="true">🇧🇷</i>
                  <strong>BREZIL</strong>
                  <small>Klike la. Gade gid Brezil la.</small>
                </span>
                <span aria-hidden="true" className="simple-country-arrow">
                  <ArrowRight size={24} />
                </span>
              </Link>
              <Link
                className="simple-country-button simple-country-chile"
                href={localizedPath("ht", "travel/chile")}
              >
                <Image
                  alt=""
                  className="simple-country-bg"
                  fill
                  sizes="(max-width: 767px) 100vw, 480px"
                  src="/images/editorial/country-chile-santiago.png"
                />
                <span aria-hidden="true" className="simple-country-shade" />
                <span className="simple-country-copy">
                  <i aria-hidden="true">🇨🇱</i>
                  <strong>CHILI</strong>
                  <small>Klike la. Gade gid Chili a.</small>
                </span>
                <span aria-hidden="true" className="simple-country-arrow">
                  <ArrowRight size={24} />
                </span>
              </Link>
            </div>
          </section>

          <section aria-labelledby="simple-step-topics">
            <div className="simple-step-head">
              <span aria-hidden="true" className="simple-step-number">
                2
              </span>
              <div>
                <h2 id="simple-step-topics">Sa ou bezwen konnen</h2>
                <p>Klike sou sa ou bezwen an.</p>
              </div>
            </div>
            <div className="simple-topic-grid">
              {[
                { icon: FileText, label: "Dokiman", hint: "Papye ou bezwen yo" },
                { icon: Briefcase, label: "Travay", hint: "Kijan pou chèche travay" },
                { icon: House, label: "Kay", hint: "Kijan pou lwe yon kay" },
                { icon: HeartPulse, label: "Sante", hint: "Kote pou w ale" }
              ].map(({ icon: Icon, label, hint }) => (
                <Link className="simple-topic" href={localizedPath("ht", "countries")} key={label}>
                  <span aria-hidden="true">
                    <Icon size={24} />
                  </span>
                  <strong>{label}</strong>
                  <small>{hint}</small>
                </Link>
              ))}
            </div>
          </section>

          <section className="simple-home-news" aria-labelledby="simple-home-news-title">
            <div className="simple-step-head">
              <span aria-hidden="true" className="simple-step-number">
                3
              </span>
              <div>
                <h2 id="simple-home-news-title">Dènye nouvèl</h2>
                <p>Klike sou yon nouvèl pou w li l.</p>
              </div>
            </div>
            <div className="simple-home-news-list">
              {LATEST_NEWS.slice(0, 2).map((article) => (
                <Link
                  className="simple-home-news-card"
                  href={localizedPath("ht", `news/${article.slug}`)}
                  key={article.slug}
                >
                  <span className="simple-home-news-image">
                    <Image alt="" fill sizes="100vw" src={article.image} />
                  </span>
                  <strong>{article.title}</strong>
                  <small>
                    {article.country} • {formatLocalizedDate(article.publishedAt, "ht")}
                  </small>
                </Link>
              ))}
            </div>
            <Link
              className="button button-secondary button-large"
              href={localizedPath("ht", "news")}
            >
              Li tout nouvèl yo
            </Link>
          </section>

          <nav aria-label="Lòt seksyon yo" className="home-section-cards">
            <Link href={localizedPath("ht", "news")}>
              <strong>Nouvèl</strong>
              <span>Li dènye nouvèl yo.</span>
            </Link>
            <Link href={localizedPath("ht", "videos")}>
              <strong>Videyo</strong>
              <span>Gade videyo yo.</span>
            </Link>
            <Link href={localizedPath("ht", "contact")}>
              <strong>Èd</strong>
              <span>Mande èd kounye a.</span>
            </Link>
          </nav>

          <p className="simple-home-note">
            <Info aria-hidden="true" size={26} />
            <span className="simple-home-note-copy">
              <strong>Sonje byen.</strong>
              <span>Nou bay enfòmasyon sèlman.</span>
              <span>Nou pa òganize vwayaj.</span>
              <span>Nou pa pwomèt viza.</span>
              <span>Se konsila a ki deside viza a.</span>
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
