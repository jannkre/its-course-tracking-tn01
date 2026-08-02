import { principleSections } from "../../content/about";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

export function AboutPrinciplesPage() {
  return (
    <AboutLayout
      current={de.about.pages.principles}
      title="Leitbild der New Elements GmbH"
      intro={
        <>
          <p className="text-base font-semibold text-ink">
            Werte und Geschäftsgrundsätze
          </p>
          <p>
            Durch unsere berufliche Weiterbildung bieten wir eine Chance für
            diejenigen, die ihre berufliche Karriere fördern,
            Qualifikationsdefizite beheben oder ihre Vermittlungsaussichten am
            Arbeitsmarkt verbessern wollen. Aus dieser Erkenntnis haben wir
            kontinuierlich seit der Unternehmensgründung attraktive
            Schulungsangebote konzipiert und durchgeführt. Unser stark
            wachsender, bundesweiter Kundenkreis sind Nachweis unserer
            engagierten, kundenorientierten und qualitativ hochwertigen
            Bildungsarbeit.
          </p>
          <p>
            Unser Leitbild hält die für die New Elements GmbH typischen Werte
            und Grundsätze fest, nach denen wir unser Handeln ausrichten.
          </p>
        </>
      }
    >
      <div className="space-y-8">
        {principleSections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold text-brand-blue">
              {section.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              {section.body}
            </p>
            {section.listLead ? (
              <p className="mt-2 text-sm font-medium text-ink">
                {section.listLead}
              </p>
            ) : null}
            {section.list ? (
              <ul className="mt-3 space-y-1.5">
                {section.list.map((entry) => (
                  <li
                    key={entry}
                    className="flex gap-2 text-sm leading-relaxed text-ink"
                  >
                    <span aria-hidden className="text-brand-orange">
                      ›
                    </span>
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <p className="text-xs text-ink-muted">Stand: 24.06.2020</p>
      </div>
    </AboutLayout>
  );
}
