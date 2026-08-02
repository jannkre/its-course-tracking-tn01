import { jobOpenings } from "../../content/about";
import { Card } from "../../components/ui";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

type JobSection = {
  heading: string;
  body: string;
};

const sections: JobSection[] = [
  {
    heading: "Stellen für Trainer",
    body: "Interessiert an einer Zusammenarbeit, sei es freiberuflich oder fest angestellt? Ihr Plus: Spannende Schulungsaufträge und professionelle Seminarplanung. Wir schätzen methodisch-didaktisches und fachliches Know-how. Neugierig? Legen Sie heute noch einen Trainer-Account an.",
  },
  {
    heading: "Stellen für Trainees",
    body: "Wir bieten Praktika für Schüler und Berufsanfänger in IT, Vertrieb und Marketing. Mehr Infos? Rufen Sie uns unter 0911/65008-30 an oder schreiben Sie an personal@newelements.de. Initiativbewerbungen sind willkommen.",
  },
  {
    heading: "Stellen für Professionals",
    body: "Ob IT-Trainer, Management-Trainer, Key Account Manager, Seminarberater, Inside Sales oder Marketing-Experte – wenn Sie nach einer inspirierenden Aufgabe in einem dynamischen Team suchen, sind Sie bei uns richtig. Ihre Innovationskraft, Ihr Wissen und Ihr Engagement sind bei uns gefragt. IT-Schulungen.com bietet ein Umfeld, das Innovationen schätzt, Kreativität anregt und Einsatz belohnt.",
  },
];

export function AboutJobsPage() {
  return (
    <AboutLayout
      current={de.about.pages.jobs}
      title="Jobs / Karriere"
      intro={
        <>
          <p className="text-base font-semibold text-ink">
            IT-Schulungen.com ist auf Wachstumskurs
          </p>
          <p>
            Wir sind auf der Suche nach talentierten Individuen, die bereit
            sind, die Erfolgsgeschichte von IT-Schulungen.com weiterzuschreiben.
            Wir wünschen uns Teammitglieder, die sich leidenschaftlich für
            gemeinsame Triumphe einsetzen und diese Erfolge zusammen feiern.
          </p>
          <p>
            Seit unserer Gründung im Jahr 2000 als Education Center der New
            Elements GmbH sind wir Vorreiter in der Digitalisierung von
            Geschäftsbereichen und -prozessen. Mit jährlich über 1.200
            Kundenprojekten, rund 7.000 bearbeiteten Schulungsanfragen und einer
            stetig wachsenden Neukundenzahl in Business, Management &amp; IT
            haben wir uns fest im Trainingssektor etabliert. Zu unseren
            renommierten Kunden gehören DAX-Unternehmen, international agierende
            Konzerne, KMUs, Ministerien und andere öffentliche Institutionen.
          </p>
        </>
      }
    >
      <div className="space-y-8">
        <div className="space-y-6">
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
        </div>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-brand-blue">
            Unsere aktuellen Stellenangebote
          </h2>
          <ul className="space-y-2">
            {jobOpenings.map((job) => (
              <li key={job}>
                <Card className="flex items-center gap-3 p-4">
                  <span aria-hidden className="text-brand-orange">
                    ›
                  </span>
                  <span className="text-sm font-medium text-ink">{job}</span>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AboutLayout>
  );
}
