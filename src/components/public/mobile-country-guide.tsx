"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Bus,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  House,
  Landmark,
  MessageCircle,
  Route,
  ShieldCheck,
  Store,
  UsersRound,
  Wallet,
  type LucideIcon
} from "lucide-react";
import { useEffect } from "react";
import {
  DESTINATION_COPY,
  whatsappLabel,
  whatsappUrl,
  type AgencyDestination
} from "@/content/agency";
import { DESTINATION_INFO } from "@/content/destination-info";
import { localizedPath } from "@/lib/i18n/paths";

const TOPIC_ICONS: Record<string, LucideIcon> = {
  documents: Building2,
  work: BriefcaseBusiness,
  housing: House,
  health: HeartPulse,
  business: Store,
  children: UsersRound,
  safety: ShieldCheck,
  community: UsersRound,
  study: GraduationCap,
  bank: Wallet,
  transport: Bus
};

const QUICK_TOPICS = [
  { id: "documents", label: "Dokiman" },
  { id: "work", label: "Travay" },
  { id: "housing", label: "Kay" },
  { id: "health", label: "Sante" }
] as const;

export function MobileCountryGuide({ country }: { country: AgencyDestination }) {
  const destination = DESTINATION_COPY[country];
  const topics = DESTINATION_INFO[country];

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const target = document.getElementById(id);
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.scrollIntoView({ block: "start" });
    }
  }, []);

  return (
    <div className={`mobile-country-experience mobile-country-experience-${country}`}>
      <section className={`mobile-country-banner mobile-country-banner-${country}`}>
        <Image alt={destination.imageAlt} fill priority sizes="100vw" src={destination.image} />
        <span aria-hidden="true" />
        <div>
          <h1>{destination.name}</h1>
          <div className="mobile-country-facts">
            <span>
              <Landmark aria-hidden="true" size={15} /> Kapital: {destination.capital}
            </span>
            <span>
              <UsersRound aria-hidden="true" size={15} /> Popilasyon: {destination.population}
            </span>
          </div>
        </div>
      </section>

      <section className="mobile-country-introduction">
        <p className="eyebrow">{destination.overviewTitle}</p>
        <p>{destination.shortIntroduction}</p>
        <p className="mobile-country-note">
          Men enfòmasyon klè, etap pa etap. Papye, travay, kay, sante, biznis, pitit, sekirite,
          etid, bank ak transpò. Klike sou yon sijè pou louvri l. Nou bay enfòmasyon sèlman. Nou pa
          òganize vwayaj. Nou pa ka pwomèt ou viza.
        </p>
        <Link className="mobile-country-route" href={localizedPath("ht", `travel/${country}`)}>
          <Route aria-hidden="true" size={22} />
          <span>
            <strong>Kijan pou ou ale {destination.name}?</strong>
            <small>Klike la. Chwazi peyi kote ou ye a. N ap montre ou etap legal yo.</small>
          </span>
          <ArrowRight aria-hidden="true" size={22} />
        </Link>
      </section>

      <nav className="mobile-country-topics" aria-label="Sijè yo">
        {QUICK_TOPICS.map((topic) => (
          <a
            href={`#${topic.id}`}
            key={topic.id}
            onClick={(event) => {
              event.preventDefault();
              const target = document.getElementById(topic.id);
              if (target instanceof HTMLDetailsElement) {
                target.open = true;
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                window.history.replaceState(null, "", `#${topic.id}`);
              }
            }}
          >
            {topic.label}
          </a>
        ))}
      </nav>

      <section
        className="mobile-country-accordions"
        aria-label={`Enfòmasyon sou ${destination.name}`}
      >
        {topics.map((topic) => {
          const Icon = TOPIC_ICONS[topic.id] ?? Building2;
          return (
            <details id={topic.id} key={topic.id}>
              <summary>
                <span aria-hidden="true">
                  <Icon size={20} />
                </span>
                <strong>{topic.title}</strong>
                <ChevronDown aria-hidden="true" size={20} />
              </summary>
              <div className="mobile-accordion-content">
                <div className="mobile-topic-photo">
                  <Image alt={topic.imageAlt} fill sizes="100vw" src={topic.image} />
                </div>
                <p>{topic.intro}</p>
                <div className="mobile-guide-topic-list">
                  {topic.items.map((item, index) => (
                    <article key={item.title}>
                      <span aria-hidden="true">{index + 1}</span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                    </article>
                  ))}
                </div>
                <a
                  className="mobile-topic-source"
                  href={topic.sourceUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Klike la pou wè paj ofisyèl la: {topic.sourceLabel}{" "}
                  <ExternalLink aria-hidden="true" size={15} />
                </a>
              </div>
            </details>
          );
        })}
      </section>

      <a
        className="travel-whatsapp mobile-country-whatsapp"
        href={whatsappUrl(country)}
        rel="noreferrer"
        target="_blank"
      >
        <MessageCircle aria-hidden="true" size={22} />
        <span>
          <strong>{whatsappLabel(country)}</strong>
          <small>Klike la pou louvri WhatsApp</small>
        </span>
        <span aria-hidden="true" className="travel-residence-arrow">
          <ArrowRight size={22} />
        </span>
      </a>
    </div>
  );
}
