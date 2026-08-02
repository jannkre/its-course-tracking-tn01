import { partnerStatements } from "../../content/about";
import { Card } from "../../components/ui";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

export function AboutPartnersPage() {
  return (
    <AboutLayout
      current={de.about.pages.partners}
      title="Starke Partnerschaften"
      intro={
        <p>
          Um unseren Kunden fundiertes Wissen und Anwendungsmöglichkeiten
          aktueller Technologien und Herstellerprodukte zu bieten, erlangen wir
          Zertifizierungen und kooperieren mit Top-Technologieanbietern. Es ist
          unser Ziel, Ihnen die hohe Qualität zu bieten, die Sie von einem
          professionellen Bildungspartner erwarten.
        </p>
      }
    >
      <h2 className="mb-4 text-lg font-semibold text-brand-blue">
        Statements unserer Partner
      </h2>
      <div className="space-y-4">
        {partnerStatements.map((statement) => (
          <Card key={statement.partner} className="p-5">
            <p className="text-sm font-semibold tracking-wide text-brand-orange-dark uppercase">
              {statement.partner}
            </p>
            <blockquote className="mt-2 space-y-3 border-l-2 border-line pl-4 text-sm leading-relaxed text-ink italic">
              {statement.quote.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </blockquote>
            <footer className="mt-3 text-sm">
              <span className="font-semibold text-ink">{statement.author}</span>
              {statement.authorRole ? (
                <span className="text-ink-muted">
                  {" "}
                  — {statement.authorRole}
                </span>
              ) : null}
            </footer>
          </Card>
        ))}
      </div>
    </AboutLayout>
  );
}
