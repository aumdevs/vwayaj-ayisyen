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
  MessageCircle
} from "lucide-react";
import { useState } from "react";
import {
  DESTINATION_COPY,
  getConsularHelp,
  RESIDENCE_COUNTRIES,
  whatsappLabel,
  whatsappUrl,
  type AgencyDestination,
  type ResidenceCountryCode
} from "@/content/agency";
import { localizedPath } from "@/lib/i18n/paths";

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
        <div className="shell desktop-agency-grid">
          <div className="desktop-agency-copy">
            <p className="eyebrow">Vwayaj Ayisyen</p>
            <h1 id="desktop-agency-title">Byenvini sou Vwayaj Ayisyen</h1>
            <p>
              Isit la w ap jwenn enfòmasyon klè pou w prepare vwayaj ou pou Chili oswa Brezil:
              dokiman, travay, kay ak sante, etap pa etap, an kreyòl senp.
            </p>
            <p className="simple-home-note">
              Sonje byen: nou pataje enfòmasyon sèlman. Nou pa òganize vwayaj, epi nou pa ka pwomèt
              ou yon viza.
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
        </div>
      </section>

      <section className="simple-home" aria-labelledby="mobile-home-title">
        <div className="simple-home-hero simple-home-hero-photo">
          <Image
            alt="Yon avyon k ap dekole pou yon nouvo vwayaj"
            className="simple-home-hero-image"
            fill
            priority
            sizes="100vw"
            src="/images/editorial/header-airplane.png"
          />
          <span aria-hidden="true" className="simple-home-hero-shade" />
          <div className="simple-home-hero-copy">
            {displayName ? (
              <p className="simple-home-greeting">
                Bonjou, {displayName}. {dailyMessage}
              </p>
            ) : null}
            <h1 id="mobile-home-title">Byenvini sou Vwayaj Ayisyen</h1>
            <p className="simple-home-intro">
              Isit la w ap jwenn enfòmasyon klè pou w prepare vwayaj ou pou Chili oswa Brezil.
            </p>
            <p className="simple-home-seal">
              <BadgeCheck aria-hidden="true" size={20} /> Enfòmasyon ofisyèl • san pwomès viza
            </p>
          </div>
        </div>

        <div className="simple-home-body">
          <section aria-labelledby="simple-step-country">
            <h2 id="simple-step-country">1. Chwazi peyi a</h2>
            <div className="simple-country-buttons">
              <Link
                className="simple-country-button simple-country-brazil"
                href={localizedPath("ht", "travel/brazil")}
              >
                <span aria-hidden="true" className="simple-country-photo">
                  <Image alt="" fill sizes="96px" src="/images/editorial/country-brazil-rio.png" />
                  <i>🇧🇷</i>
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
                <span aria-hidden="true" className="simple-country-photo">
                  <Image
                    alt=""
                    fill
                    sizes="96px"
                    src="/images/editorial/country-chile-santiago.png"
                  />
                  <i>🇨🇱</i>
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

          <p className="simple-home-note">
            <strong>Sonje byen:</strong> nou pataje enfòmasyon sèlman. Nou pa òganize vwayaj, epi
            nou pa ka pwomèt ou yon viza.
          </p>
        </div>
      </section>
    </>
  );
}
