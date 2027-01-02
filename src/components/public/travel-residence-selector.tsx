import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { DESTINATION_COPY, RESIDENCE_COUNTRIES, type AgencyDestination } from "@/content/agency";
import { localizedPath } from "@/lib/i18n/paths";

const ORDER = ["haiti", "dominican-republic", "mexico", "usa", "chile", "brazil", "other"] as const;

const SUBTITLES: Record<string, string> = {
  haiti: "Mwen ap viv Ayiti",
  "dominican-republic": "Mwen ap viv Sendomeng",
  mexico: "Mwen ap viv Meksik",
  usa: "Mwen ap viv Etazini",
  chile: "Mwen deja ap viv Chili",
  brazil: "Mwen deja ap viv Brezil",
  other: "Mwen ap viv yon lòt kote"
};

export function TravelResidenceSelector({ destination }: { destination: AgencyDestination }) {
  const destinationCopy = DESTINATION_COPY[destination];
  // The destination itself never appears as a place of residence:
  // going to Brazil, Brazil is not in the list; same for Chile.
  const ordered = ORDER.filter((code) => code !== destination)
    .map((code) => RESIDENCE_COUNTRIES.find((residence) => residence.code === code))
    .filter((residence) => residence !== undefined);

  return (
    <main className={`travel-selector-page travel-selector-${destination}`}>
      <header className="travel-selector-masthead">
        <Image
          alt=""
          className="travel-selector-masthead-image"
          fill
          priority
          sizes="100vw"
          src={destinationCopy.image}
        />
        <span aria-hidden="true" className="travel-selector-masthead-shade" />
        <div className="shell travel-selector-masthead-copy">
          <p className="eyebrow">Gid vwayaj · {destinationCopy.name}</p>
          <h1 id="residence-selector-title">
            Ou vle ale {destinationCopy.name.toUpperCase()}. Nan ki peyi ou ap viv kounye a?
          </h1>
          <p className="travel-selector-intro">
            Klike sou peyi kote ou ap viv la. N ap montre ou etap yo pou peyi sa a.
          </p>
        </div>
      </header>

      <section className="travel-selector-panel" aria-labelledby="residence-selector-title">
        <div className="travel-residence-grid">
          {ordered.map((residence, index) => (
            <Link
              className={`travel-residence-button travel-residence-${residence.code}`}
              href={localizedPath("ht", `travel/${destination}/from/${residence.code}`)}
              key={residence.code}
            >
              <span aria-hidden="true" className="travel-residence-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="travel-residence-text">
                <strong>
                  <i aria-hidden="true">{residence.flag}</i> {residence.label}
                </strong>
                <small>{SUBTITLES[residence.code]}</small>
              </span>
              <span aria-hidden="true" className="travel-residence-arrow">
                <ArrowRight size={22} />
              </span>
            </Link>
          ))}
        </div>

        <p className="simple-home-seal travel-selector-seal">
          <BadgeCheck aria-hidden="true" size={20} /> Enfòmasyon ofisyèl • nou pa pwomèt viza
        </p>
      </section>
    </main>
  );
}
