import { Link } from "react-router-dom";
import { accountFeatures } from "../../content/about";
import { buttonClass, Card } from "../../components/ui";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

export function AboutMyAccountPage() {
  return (
    <AboutLayout
      current={de.about.pages.myAccount}
      title="Nutzen Sie die Vorteile eines persönlichen Accounts: Mein IT-Schulungen.com"
      intro={
        <p>
          „Mein IT-Schulungen.com“ ist Ihr persönlicher Bereich auf unserem
          Schulungsportal. Erstellen Sie Ihren kostenfreien Account und
          profitieren Sie von vielen komfortablen Funktionen, die Ihnen Ihre
          Seminarplanung und -verwaltung vereinfachen.
        </p>
      }
    >
      <div className="space-y-8">
        <div className="flex flex-wrap gap-3">
          <Link to="/register" className={buttonClass("primary")}>
            Anmelden / Registrieren
          </Link>
        </div>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-brand-blue">
            Das sind Ihre Komfort-Funktionen:
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {accountFeatures.map((feature) => (
              <li key={feature.title}>
                <Card className="h-full p-5">
                  <p className="text-base font-semibold text-brand-blue">
                    {feature.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {feature.body}
                  </p>
                  {feature.link ? (
                    <p className="mt-3 text-sm font-semibold text-brand-orange-dark">
                      {feature.link}
                    </p>
                  ) : null}
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-blue">
            Kostenlos und ohne Verpflichtungen
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            Wie bereits erwähnt: ihr Account bei „Mein IT-Schulungen.com“ ist
            kostenlos und bietet Ihnen nur Vorteile.
          </p>
          <Link to="/register" className={buttonClass("primary", "mt-4")}>
            Anmelden / Registrieren
          </Link>
        </section>
      </div>
    </AboutLayout>
  );
}
