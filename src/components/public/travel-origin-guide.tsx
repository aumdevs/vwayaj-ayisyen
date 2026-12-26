import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  ExternalLink,
  FileText,
  HeartPulse,
  House,
  MessageCircle,
  ShieldAlert,
  Store
} from "lucide-react";
import { localizedPath } from "@/lib/i18n/paths";
import {
  DESTINATION_COPY,
  RESIDENCE_COUNTRIES,
  whatsappLabel,
  whatsappUrl
} from "@/content/agency";
import type { TravelGuide } from "@/content/travel-guides";

export function TravelOriginGuide({ guide }: { guide: TravelGuide }) {
  const destination = DESTINATION_COPY[guide.destination];
  const destinationFlag = guide.destination === "chile" ? "🇨🇱" : "🇧🇷";
  const residenceFlag =
    RESIDENCE_COUNTRIES.find(({ code }) => code === guide.residence)?.flag ?? "🌎";

  return (
    <main className="travel-origin-page">
      <header className="travel-origin-hero">
        <Image
          alt={destination.imageAlt}
          fill
          priority
          sizes="(max-width: 767px) 100vw, 60vw"
          src={destination.image}
        />
        <span aria-hidden="true" />
        <div className="shell">
          <div className="travel-origin-hero-card">
            <div
              className="travel-route-badges"
              aria-label={`${guide.residenceLabel} pou ${destination.name}`}
            >
              <span>
                <i aria-hidden="true">{residenceFlag}</i>
                {guide.residenceLabel}
              </span>
              <span aria-hidden="true">→</span>
              <strong>
                <i aria-hidden="true">{destinationFlag}</i>
                {destination.name}
              </strong>
            </div>
            <h1>{guide.title}</h1>
            <p>{guide.introduction}</p>
            <p className="travel-origin-simple-intro">
              Men etap yo, youn apre lòt. Li yo dousman. Pa depanse lajan anvan ou konprann.
            </p>
          </div>
        </div>
      </header>

      <div className="shell travel-origin-layout">
        <section className="travel-situation" aria-labelledby="travel-situation-title">
          <h2 id="travel-situation-title">Sitiyasyon an, klè epi san pwomès</h2>
          <p>{guide.situation}</p>
        </section>

        <section className="travel-warning" aria-labelledby="travel-warning-title">
          <ShieldAlert aria-hidden="true" size={26} />
          <div>
            <h2 id="travel-warning-title">Atansyon: fwod</h2>
            <p>{guide.warning}</p>
          </div>
        </section>

        <section className="travel-step-section" aria-labelledby="travel-steps-title">
          <div className="travel-section-heading">
            <p className="eyebrow">Ann fè l ansanm</p>
            <h2 id="travel-steps-title">Etap pa etap</h2>
            <p>Fini yon etap. Tcheke li. Apre, pase nan pwochen an.</p>
          </div>
          <ol className="travel-step-list">
            {guide.steps.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  {step.note ? <small>{step.note}</small> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="travel-checklist" aria-labelledby="travel-checklist-title">
          <div>
            <p className="eyebrow">Papye yo</p>
            <h2 id="travel-checklist-title">Ti lis pou kenbe bò kote ou</h2>
          </div>
          <ul>
            {guide.checklist.map((item) => (
              <li key={item}>
                <span aria-hidden="true">
                  <Check size={17} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="travel-official-panel">
          <p className="eyebrow">Kote ki bon an</p>
          <h2>{guide.consularTitle}</h2>
          <p>{guide.consularBody}</p>
          <div>
            <a className="button" href={guide.consularUrl} rel="noreferrer" target="_blank">
              Klike la pou kontakte biwo responsab la <ExternalLink aria-hidden="true" size={17} />
            </a>
            <a
              className="button button-quiet"
              href={guide.processUrl}
              rel="noreferrer"
              target="_blank"
            >
              {guide.processLabel} <ExternalLink aria-hidden="true" size={17} />
            </a>
          </div>
          <h3 className="travel-sources-title">Paj ofisyèl yo</h3>
          <ul className="travel-sources">
            {guide.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} rel="noreferrer" target="_blank">
                  {source.label} <ExternalLink aria-hidden="true" size={15} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="travel-topics" aria-labelledby="travel-topics-title">
          <h2 id="travel-topics-title">Lè ou rive {destination.name}: sa ou bezwen konnen</h2>
          <div className="simple-topic-grid">
            {[
              { icon: FileText, label: "Papye", anchor: "documents" },
              { icon: Briefcase, label: "Travay", anchor: "work" },
              { icon: House, label: "Kay", anchor: "housing" },
              { icon: HeartPulse, label: "Sante", anchor: "health" },
              { icon: Store, label: "Biznis", anchor: "business" }
            ].map(({ icon: Icon, label, anchor }) => (
              <Link
                className="simple-topic"
                href={`${localizedPath("ht", `countries/${guide.destination}`)}#${anchor}`}
                key={label}
              >
                <span aria-hidden="true">
                  <Icon size={22} />
                </span>
                <strong>{label}</strong>
              </Link>
            ))}
          </div>
        </section>

        <a
          className="travel-whatsapp"
          href={whatsappUrl(guide.destination)}
          rel="noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" size={22} />
          <span>
            <strong>{whatsappLabel(guide.destination)}</strong>
            <small>Klike la pou louvri WhatsApp</small>
          </span>
          <span aria-hidden="true" className="travel-residence-arrow">
            <ArrowRight size={22} />
          </span>
        </a>

        <p className="travel-agency-notice">
          Vwayaj Ayisyen bay enfòmasyon sèlman. Nou pa òganize vwayaj. Nou pa vann tikè. Nou pa ka
          pwomèt ou viza oswa rezidans. Règ yo ka chanje. Toujou verifye sou paj ofisyèl la. Fè sa
          anvan ou peye oswa vwayaje.
        </p>
      </div>
    </main>
  );
}
