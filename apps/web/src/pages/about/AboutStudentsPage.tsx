import { buttonClass } from "../../components/ui";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

export function AboutStudentsPage() {
  return (
    <AboutLayout
      current={de.about.pages.students}
      title="Vergünstigte Seminarpreise für Studenten"
      intro={
        <>
          <p className="text-base font-semibold text-ink">
            Wir haben ein Bildungsangebot, das Sie nicht ablehnen können!
          </p>
          <p>
            Egal, ob Sie Ihr Wissen während des Studiums vertiefen oder kurz vor
            dem Abschluss Ihre beruflichen Chancen verbessern möchten – wir bei
            IT-Schulungen.com unterstützen Sie auf Ihrem Bildungsweg und machen
            Ihnen die Teilnahme an unseren Seminaren so einfach wie möglich.
          </p>
        </>
      }
    >
      <div className="space-y-6 text-sm leading-relaxed text-ink">
        <p>
          Seit über 20 Jahren sind wir führend in der Entwicklung und
          Durchführung von beruflicher Weiterbildung auf höchstem Niveau. Als
          Spezialist für IT-Schulungen erfüllen wir professionelle Standards in
          den Bereichen Software- und Webentwicklung. Darüber hinaus zeichnen
          wir uns durch unsere technologische Expertise aus und gehören zu den
          führenden Anbietern in den Bereichen Cloud-Technologien, Datenanalyse,
          Big Data, Machine Learning und Künstliche Intelligenz.
        </p>
        <p>
          Die digitale Transformation hat dazu geführt, dass IT-Themen zunehmend
          in andere Unternehmensbereiche und -prozesse einfließen. Deshalb
          kombinieren wir bei IT-Schulungen.com IT-Themen mit Management- und
          Führungsthemen. Unser Portfolio umfasst über 100 Schulungsthemen zu
          Digitaler Transformation, Digitalem Marketing, Agilität,
          Cloud-Technologien, IT-Sicherheit und vielen weiteren Bereichen.
          Überzeugen Sie sich selbst von unseren über 2.500 Seminaren auf
          unserer Website!
        </p>

        <section>
          <h2 className="text-lg font-semibold text-brand-blue">
            So profitieren Sie von den reduzierten Seminargebühren
          </h2>
          <p className="mt-2">
            Möchten Sie von vergünstigten Seminarpreisen profitieren? Senden Sie
            uns einfach eine Kopie Ihres gültigen Studentenausweises an{" "}
            <a
              href="mailto:info@it-schulungen.com"
              className="text-brand-blue hover:underline"
            >
              info@it-schulungen.com
            </a>
            . Sie erhalten von uns einen Gutscheincode, mit dem Sie bis zu 50 %
            Rabatt auf unsere Seminargebühren erhalten.
          </p>
          <p className="mt-3">
            Der Gutschein ist für Seminare einsetzbar, die als gesicherte
            Termine ausgewiesen sind – so stellen wir sicher, dass die Kurse
            garantiert stattfinden. Übrigens: Auch während der Pandemie haben
            wir unser Weiterbildungsangebot uneingeschränkt aufrechterhalten.
            Viele unserer Seminare werden online von erfahrenen Trainern
            durchgeführt – ganz bequem ohne Reiseaufwand!
          </p>
          <p className="mt-3">
            Haben Sie noch Fragen? Kontaktieren Sie uns gerne unter{" "}
            <a
              href="tel:+4991165008222"
              className="text-brand-blue hover:underline"
            >
              +49 911 6500 8222
            </a>{" "}
            – wir helfen Ihnen weiter!
          </p>
        </section>

        <div>
          <a
            href="mailto:info@it-schulungen.com"
            className={buttonClass("primary")}
          >
            Studentenrabatt anfragen
          </a>
        </div>
      </div>
    </AboutLayout>
  );
}
