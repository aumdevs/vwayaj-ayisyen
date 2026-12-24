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
  MessageCircle,
  Play
} from "lucide-react";
import { useState } from "react";
import {
  DESTINATION_COPY,
  NEWS_ARTICLES,
  getConsularHelp,
  RESIDENCE_COUNTRIES,
  type AgencyDestination,
  type ResidenceCountryCode
} from "@/content/agency";
import { AdSlot } from "@/components/public/ad-slot";
import { COMMUNITY_VIDEOS } from "@/content/videos";
import { formatLocalizedDate } from "@/lib/i18n/dates";
import { localizedPath } from "@/lib/i18n/paths";

type AgencyHomeProps = {
  dailyMessage: string;
  displayName: string | null;
  whatsappNumber: string | null;
};

function buildWhatsappUrl(number: string | null, destination: AgencyDestination): string | null {
  if (!number || !/^\d{8,15}$/.test(number)) return null;
  const message = encodeURIComponent(
    `Bonjou, mwen ta renmen jwenn èd Vwayaj Ayisyen pou pwojè mwen pou ${DESTINATION_COPY[destination].name}.`
  );
  return `https://wa.me/${number}?text=${message}`;
}

export function AgencyHome({ dailyMessage, displayName, whatsappNumber }: AgencyHomeProps) {
  const [destination, setDestination] = useState<AgencyDestination | null>(null);
  const [residence, setResidence] = useState<ResidenceCountryCode | "">("");
  const result = destination && residence ? getConsularHelp(destination, residence) : null;
  const whatsappUrl = destination ? buildWhatsappUrl(whatsappNumber, destination) : null;
  const [videoFilter, setVideoFilter] = useState<"Tout" | "Brezil" | "Chili">("Tout");
  const visibleVideos = COMMUNITY_VIDEOS.filter(
    (video) => videoFilter === "Tout" || video.country === videoFilter || video.country === "Tou de"
  );

  return (
    <>
      <section className="desktop-agency-home" aria-labelledby="desktop-agency-title">
        <div className="shell desktop-agency-grid">
          <div className="desktop-agency-copy">
            <p className="eyebrow">Ajans Vwayaj Ayisyen</p>
            <h1 id="desktop-agency-title">Ou vle ale Chili oswa Brezil?</h1>
            <p>
              Chwazi Chili oswa Brezil. N ap montre w chemen ki koresponn ak peyi kote w ap viv la,
              epi w ap deside si w vle fè demach la poukont ou oswa mande nou èd.
            </p>
            <p className="simple-home-seal">
              <BadgeCheck aria-hidden="true" size={20} /> Enfòmasyon ofisyèl • san pwomès viza
            </p>
          </div>

          <div className="desktop-destination-choices">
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
                <p className="eyebrow">Dezyèm etap</p>
                <h2 id="residence-title">Nan ki peyi ou rete kounye a?</h2>
                <p>
                  Nou gen gid presi pou sis peyi yo. Si ou rete yon lòt kote, chwazi “Lòt peyi” pou
                  wè kijan pou kontakte biwo ki responsab la.
                </p>
              </div>
              <label className="agency-country-select">
                <span>Chwazi peyi kote ou rete a</span>
                <span>
                  <select
                    onChange={(event) =>
                      setResidence(event.target.value as ResidenceCountryCode | "")
                    }
                    value={residence}
                  >
                    <option value="">Chwazi yon peyi</option>
                    {RESIDENCE_COUNTRIES.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.label}
                      </option>
                    ))}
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
                  <p className="eyebrow">Chemen pa w la</p>
                  <h2>
                    Ou rete {RESIDENCE_COUNTRIES.find(({ code }) => code === residence)?.label} epi
                    ou vle ale {DESTINATION_COPY[destination].name}
                  </h2>
                  <p>
                    Kòmanse pa idantifye rezon vwayaj la: vizit, fanmi, etid, travay oswa yon baz
                    rezidans. Apre sa, verifye si konsila ki responsab kote ou rete a resevwa
                    kategori sa a epi prepare dokiman yo anvan ou pran randevou.
                  </p>
                  <h3>{result.title}</h3>
                  <p>{result.body}</p>
                </div>
              </div>
              <div className="desktop-result-actions">
                <a className="button" href={result.url} rel="noreferrer" target="_blank">
                  Fè demach la poukont mwen <ExternalLink aria-hidden="true" size={18} />
                </a>
                {whatsappUrl ? (
                  <a
                    className="button button-whatsapp"
                    href={whatsappUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Mande nou èd <MessageCircle aria-hidden="true" size={18} />
                  </a>
                ) : (
                  <span className="agency-whatsapp-unavailable">
                    <MessageCircle aria-hidden="true" size={18} /> WhatsApp pa disponib pou kounye a
                  </span>
                )}
              </div>
            </article>
          ) : null}
        </div>
      </section>

      <section className="simple-home" aria-labelledby="mobile-home-title">
        <div className="simple-home-hero">
          {displayName ? (
            <p className="simple-home-greeting">
              Bonjou, {displayName}. {dailyMessage}
            </p>
          ) : null}
          <h1 id="mobile-home-title">Ou vle ale Chili oswa Brezil?</h1>
          <p className="simple-home-intro">
            Nou eksplike w etap pa etap, an kreyòl senp, sa lalwa di.
          </p>
          <p className="simple-home-seal">
            <BadgeCheck aria-hidden="true" size={20} /> Enfòmasyon ofisyèl • san pwomès viza
          </p>
        </div>

        <div className="simple-home-body">
          <section aria-labelledby="simple-step-country">
            <h2 id="simple-step-country">1. Chwazi peyi a</h2>
            <div className="simple-country-buttons">
              <Link
                className="simple-country-button simple-country-brazil"
                href={localizedPath("ht", "travel/brazil")}
              >
                <span aria-hidden="true" className="simple-country-flag">
                  🇧🇷
                </span>
                <span>
                  <strong>BREZIL</strong>
                  <small>Klike la a: gid Brezil la</small>
                </span>
                <span aria-hidden="true" className="simple-country-arrow">
                  <ArrowRight size={22} />
                </span>
              </Link>
              <Link
                className="simple-country-button simple-country-chile"
                href={localizedPath("ht", "travel/chile")}
              >
                <span aria-hidden="true" className="simple-country-flag">
                  🇨🇱
                </span>
                <span>
                  <strong>CHILI</strong>
                  <small>Klike la a pou w wè gid Chili a</small>
                </span>
                <span aria-hidden="true" className="simple-country-arrow">
                  <ArrowRight size={22} />
                </span>
              </Link>
            </div>
          </section>

          <section aria-labelledby="simple-step-topics">
            <h2 id="simple-step-topics">2. Sa w bezwen konnen</h2>
            <div className="simple-topic-grid">
              {[
                { icon: FileText, label: "Dokiman" },
                { icon: Briefcase, label: "Travay" },
                { icon: House, label: "Kay" },
                { icon: HeartPulse, label: "Sante" }
              ].map(({ icon: Icon, label }) => (
                <Link className="simple-topic" href={localizedPath("ht", "countries")} key={label}>
                  <span aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <strong>{label}</strong>
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="simple-step-news">
            <div className="simple-section-head">
              <h2 id="simple-step-news">3. Nouvèl enpòtan</h2>
              <Link className="simple-all-news" href={localizedPath("ht", "news")}>
                Tout nouvèl
              </Link>
            </div>
            <div className="simple-news-list">
              {[
                NEWS_ARTICLES.find((article) => article.country === "Brezil"),
                NEWS_ARTICLES.find((article) => article.country === "Chili")
              ]
                .filter((article) => article !== undefined)
                .map((article) => (
                  <article
                    className={`simple-news-card simple-news-${article.country === "Brezil" ? "brazil" : "chile"}`}
                    key={article.slug}
                  >
                    <p className="simple-news-meta">
                      {article.country.toUpperCase()} •{" "}
                      <time dateTime={article.publishedAt}>
                        {formatLocalizedDate(article.publishedAt, "ht")}
                      </time>
                    </p>
                    <h3>{article.title}</h3>
                    <Link
                      className="simple-news-link"
                      href={localizedPath("ht", `news/${article.slug}`)}
                    >
                      Li nouvèl la <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </article>
                ))}
            </div>
          </section>

          <AdSlot placement="home" />

          <section aria-labelledby="simple-step-videos" id="videyo">
            <h2 id="simple-step-videos">4. Videyo moun k ap pale</h2>
            <p className="simple-videos-intro">
              Ayisyen k ap viv Brezil ak Chili ap eksplike lavi a.
            </p>
            <div className="simple-video-filters" aria-label="Filtre videyo yo">
              {(["Tout", "Brezil", "Chili"] as const).map((filter) => (
                <button
                  aria-pressed={videoFilter === filter}
                  className={`simple-video-filter simple-video-filter-${filter.toLowerCase()}`}
                  key={filter}
                  onClick={() => setVideoFilter(filter)}
                  type="button"
                >
                  {filter.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="simple-video-list">
              {visibleVideos.map((video) => (
                <a
                  className={`simple-video-card simple-video-${video.country === "Chili" ? "chile" : "brazil"}`}
                  href={video.url}
                  key={video.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="simple-video-band">
                    <span className="simple-video-kicker">{video.country.toUpperCase()}</span>
                    <span aria-hidden="true" className="simple-video-play">
                      <Play size={26} />
                    </span>
                  </span>
                  <span className="simple-video-copy">
                    <strong>{video.title}</strong>
                    <small>{video.language} • YouTube</small>
                  </span>
                </a>
              ))}
            </div>
            <p className="simple-videos-note">
              Videyo yo se oryantasyon. Verifye toujou nan sous ofisyèl yo.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
