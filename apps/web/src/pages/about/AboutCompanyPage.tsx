import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

type Section = {
  heading: string;
  paragraphs: string[];
};

const sections: Section[] = [
  {
    heading: "Wir sind Vordenker, Mitdenker und Wegbegleiter",
    paragraphs: [
      "Unser Seminar-Portfolio verbindet Zukunftsthemen mit realen Anforderungen der Unternehmen von heute. Mit unseren innovativen Market-Research-Lösungen erkennen wir frühzeitig Technologie-Trends und zukünftigen Schulungsbedarf. Als mitdenkender Partner entwickeln wir daraus passgenaue Seminare und Angebote für Ihren Wissensvorsprung.",
      "Weil wir die Sichtweisen von Software-Architekten, Daten-Analysten, Personalverantwortlichen und Managern gleichermaßen verstehen, können wir eine ganzheitliche Fortbildungsstrategien anbieten – über das einzelne Seminar hinaus.",
    ],
  },
  {
    heading: "Wir sind Innovatoren",
    paragraphs: [
      "Als IT-Schulungen.com kennen wir die Welt der Daten und der Software-Entwicklung aus eigener Kompetenz und Erfahrung. Damit Sie Ihre Ziele in der Weiterbildung bestmöglich erreichen können, verlassen wir eingefahrene, branchenübliche Gleise und gehen ganz neue, innovative Wege: mit personalisierbaren digitalen Seminaren oder einer intelligenten Online-Lernplattform mit Funktionen und Methoden der Künstlichen Intelligenz.",
    ],
  },
  {
    heading: "Von Digitalisierung und Digitaler Transformation",
    paragraphs: [
      "Die Digitalisierung krempelt klassische Karrierepfade und Geschäftsmodelle um. Wir unterstützen nicht nur IT-Professionals und Management beim Aufbau von Know-how, sondern wecken auch bei Quereinsteigern aus unterschiedlichsten Bereichen die Begeisterung für eine zweite Laufbahn.",
      "Mit Bootcamps, Transformations-Lernpfaden und Mindsets machen wir sie fit für einen zukunftsfähigen Einsatz – unter anderem als Digitalisierungsexperte, Data Analyst, IT-Security Spezialist, Software-Architekt oder moderner Entwickler.",
    ],
  },
  {
    heading:
      "Tradition, Innovation, Disruption: unsere Themenschwerpunkte – ihr Know-how für den digitalen Wandel",
    paragraphs: [
      "Wir bei IT-Schulungen.com setzen Schwerpunkte in unserem Seminarportfolio dort, wo durch neue Technologien Geschäftsmodelle revolutioniert werden – und umgekehrt!",
      "Big Data, Cloud Computing, Data Science, Digitalisierung, IoT, Mobile, IT-Security, Künstliche Intelligenz, Softwareentwicklung, Machine Learning und Robotik sind die Basis für kommende Entwicklungen, Methoden und Mindsets – hier bauen wir für Sie Kapazitäten aus!",
    ],
  },
  {
    heading: "Neues Lernen – Gemeinsam, Digital und „Social“",
    paragraphs: [
      "Die Vielzahl neuer Technologien und Methoden stellen die Unternehmensverantwortlichen in der Weiterbildung und auch den Lernenden vor völlig neue Herausforderungen: Qualität und Quantität der Themen wollen bewertet werden und verlangen zeitnahe Kursbestimmungen.",
      "Social Learning, personalisiertes Lernen, neue Lernformate und kollaborativer Austausch über intelligente Corporate Learning Plattformen wie Qualiero.com sind nur einige unserer Antworten, um die Innovationskraft unserer Kunden in der digitalen Transformation zu fördern.",
    ],
  },
  {
    heading:
      "IT-Fachwissen und Methodenkompetenz gepaart mit didaktischer Expertise",
    paragraphs: [
      "Über 750 praxiserfahrene Dozenten aus IT und Management stehen bundesweit zur Verfügung, um die Anforderungen unserer Kunden auch bei einer hohen Zahl von Schulungsanfragen flexibel abzudecken.",
      "Auch über den Rahmen einer Schulung hinaus können Sie unsere Trainer bei Ihrem Projekt als Berater oder Projektleiter mit Expertenwissen unterstützen.",
    ],
  },
  {
    heading: "Firmen-Services",
    paragraphs: [
      "Firmenweite Fortbildungen gestalten wir mit unseren Training Services passgenau – mit individueller Agenda, in direkter Absprache zwischen Kunde und dem durchführenden Trainer. Als Firmenschulung in unseren Räumen oder inhouse, als individuelles Coaching oder im Rahmen einer Virtual Corporate Academy – ganz nach Bedarf.",
      "Viele Kunden vertrauen uns dabei ihre langfristig angelegte Weiterbildungsstrategie an, die wir auf deren Unternehmensziele und -abläufe abstimmen. Sehen Sie sich gerne dazu unsere Referenzen an.",
    ],
  },
];

export function AboutCompanyPage() {
  return (
    <AboutLayout
      current={de.about.title}
      title="IT-Schulungen.com – Das Education Center der New Elements GmbH"
      intro={
        <>
          <p className="text-base font-semibold text-ink">
            Qualität ist unser Anspruch
          </p>
          <p>
            Seit über 25 Jahren überzeugen wir mit unseren Leistungen in
            Seminaren, Consulting und Projekten im IT-Umfeld und zählen zu den
            führenden IT-Dienstleistern bundesweit.
          </p>
          <p>
            Unser Focus auf qualitativ anspruchsvolle und aktuelle
            Seminar-Themen auf dem IT-Sektor und die Sicherstellung des
            Transfererfolgs hat sich bewährt. Auf Projekterfahrung aufgebautes
            Wissen ist unsere erfolgreiche Grundlage, um Theorie und Praxis – im
            Zusammenspiel mit Best-Practice-Beispielen – optimal zu vermitteln.
          </p>
          <p>
            Unter der Berücksichtigung aller Indikatoren verfolgen wir einen
            integrativen Ansatz, um ein Maximum an qualitativem Output mit dem
            höchstmöglichen Mehrwert zu liefern. Die Unabhängigkeit von
            Herstellern und unsere Neutralität bilden das Fundament für Ihre
            Zufriedenheit und Ihren Erfolg. Optimale Interaktion zwischen
            Experten, Teams und Partnern mit Ihnen als Kunden sind unser Rezept,
            das Know-how aus den vielfältigen Themenbereichen im IT-Bereich
            flexibel und lösungsorientiert in Ihre Projektarbeit bzw. Ihren
            Wertschöpfungsprozess einfließen zu lassen.
          </p>
        </>
      }
    >
      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-lg font-semibold text-brand-blue">
              {section.heading}
            </h2>
            <div className="mt-2 space-y-3 text-sm leading-relaxed text-ink">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </AboutLayout>
  );
}
