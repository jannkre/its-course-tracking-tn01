import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

type LocationSection = {
  heading: string;
  body: string;
};

const sections: LocationSection[] = [
  {
    heading: "Schulungszentren in Deutschland",
    body: "An 21 Standorten in Deutschland stehen modern ausgestattete Schulungszentren mit Seminarräumen für Ihre Schulung zur Verfügung. Dadurch können wir die Kurse auch in Ihrer Nähe durchführen.",
  },
  {
    heading: "Zentrale Beratung",
    body: "Für alle Standorte in D-A-CH steht Ihnen unser Team zentral in Nürnberg zur Verfügung. Wir freuen uns auf Ihre Anfrage.",
  },
  {
    heading: "Raum mieten",
    body: "Zudem bieten wir die Möglichkeit unsere Räume zu mieten und gegebenenfalls die erforderliche technische Infrastruktur für Ihre Bedürfnisse mit anzumieten. Auf Wunsch bereiten wir für Sie die Räumlichkeiten und die Technik vor und stellen Ihnen gerne auch die Verpflegung während den Pausen zur Verfügung.",
  },
];

const countries = ["Deutschland", "Österreich", "Schweiz"];

export function AboutLocationsPage() {
  return (
    <AboutLayout
      current={de.about.pages.locations}
      title="Seminarstandorte D-A-CH"
    >
      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-lg font-semibold text-brand-blue">
              {section.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              {section.body}
            </p>
          </section>
        ))}
        <section>
          <h2 className="text-lg font-semibold text-brand-blue">
            Zu den Standorten in
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {countries.map((country) => (
              <li
                key={country}
                className="rounded-xs border border-line bg-surface px-3 py-1.5 text-sm font-medium text-brand-blue"
              >
                {country}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AboutLayout>
  );
}
