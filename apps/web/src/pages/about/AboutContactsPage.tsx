import { contacts } from "../../content/about";
import { Card } from "../../components/ui";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

export function AboutContactsPage() {
  return (
    <AboutLayout
      current={de.about.pages.contacts}
      title="Ansprechpartner"
      intro={
        <>
          <p>
            Unser Schulungszentrum steht für individuelle Betreuung, um Ihnen
            anforderungsgerechte und bedarfsoptimierte Lösungen für Ihre
            Seminare zu bieten. Dabei setzen wir auf eine umfassende Beratung,
            unter Beachtung Ihrer Wünsche – auch für Inhouse-Schulungen und
            Coachings.
          </p>
          <p>
            Mit unserer langjährigen Erfahrung bieten wir nach Ihren Ansprüchen
            das passende Seminar für Ihr Unternehmen – individuell,
            bedarfsgerecht und professionell. Unser Team aus erfahrenen
            Seminarberatern, Trainer-Managern und Vertriebsmitarbeitern steht
            Ihnen gerne telefonisch oder per E-Mail für den ersten Schritt in
            eine starke Zukunft zur Seite.
          </p>
        </>
      }
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {contacts.map((contact) => (
          <li key={contact.name}>
            <Card className="h-full p-4">
              <p className="text-base font-semibold text-brand-blue">
                {contact.name}
              </p>
              <p className="mt-0.5 text-sm text-ink-muted">{contact.role}</p>
              <dl className="mt-3 space-y-1 text-sm">
                <div className="flex gap-2">
                  <dt className="text-ink-muted">Telefon:</dt>
                  <dd>
                    <a
                      href={`tel:${contact.phone.replace(/[\s-]/g, "")}`}
                      className="text-brand-blue hover:underline"
                    >
                      {contact.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-ink-muted">E-Mail:</dt>
                  <dd>
                    <a
                      href={`mailto:${contact.email}`}
                      className="break-all text-brand-blue hover:underline"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </Card>
          </li>
        ))}
      </ul>
    </AboutLayout>
  );
}
