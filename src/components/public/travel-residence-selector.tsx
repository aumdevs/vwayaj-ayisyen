import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { DESTINATION_COPY, RESIDENCE_COUNTRIES, type AgencyDestination } from "@/content/agency";
import { localizedPath } from "@/lib/i18n/paths";

const ORDER = ["haiti", "dominican-republic", "mexico", "usa", "chile", "brazil", "other"] as const;

const SUBTITLES: Record<string, string> = {
  haiti: "M ap viv Ayiti",
  "dominican-republic": "M ap viv Sendomeng",
  mexico: "M ap viv Meksik",
  usa: "M ap viv Etazini",
  chile: "Mwen deja Chili",
  brazil: "Mwen deja Brezil",
  other: "Yon lòt kote"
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
      <section className="travel-selector-panel" aria-labelledby="residence-selector-title">
        <h1 id="residence-selector-title">
          Ou vle ale {destinationCopy.name.toUpperCase()}. Nan ki peyi ou ye kounye a?
        </h1>
        <p className="travel-selector-intro">
          Klike sou peyi kote w ap viv la. N ap montre w etap yo pou peyi sa a.
        </p>

        <div className="travel-residence-grid">
          {ordered.map((residence) => (
            <Link
              className={`travel-residence-button travel-residence-${residence.code}`}
              href={localizedPath("ht", `travel/${destination}/from/${residence.code}`)}
              key={residence.code}
            >
              <span className="travel-residence-text">
                <strong>{residence.label}</strong>
                <small>{SUBTITLES[residence.code]}</small>
              </span>
              <span aria-hidden="true" className="travel-residence-arrow">
                <ArrowRight size={22} />
              </span>
            </Link>
          ))}
        </div>

        <p className="simple-home-seal travel-selector-seal">
          <BadgeCheck aria-hidden="true" size={20} /> Enfòmasyon ofisyèl • san pwomès viza
        </p>
      </section>
    </main>
  );
}
