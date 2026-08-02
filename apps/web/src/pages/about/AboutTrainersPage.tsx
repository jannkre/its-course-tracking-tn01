import { Link } from "react-router-dom";
import { trainerBenefits } from "../../content/about";
import { buttonClass, Card } from "../../components/ui";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

export function AboutTrainersPage() {
  return (
    <AboutLayout
      current={de.about.pages.trainers}
      title="Trainer und Dozenten"
      intro={
        <p>
          Der Service-Bereich für unsere freiberuflichen Trainer und Dozenten.
        </p>
      }
    >
      <div className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="flex flex-col p-5">
            <h2 className="text-base font-semibold text-brand-blue">
              Jetzt Trainer/Dozent bei IT-Schulungen.com werden
            </h2>
            <p className="mt-2 grow text-sm leading-relaxed text-ink">
              Registrieren Sie sich ganz einfach bei IT-Schulungen. Hinterlegen
              Sie Ihr Kompetenz Profil als Trainer/Dozent und wir kommen mit
              passenden Seminar-Anfragen auf Sie zu. In einem Vorgespräch
              besprechen wir Umfang und Qualität des Seminars.
            </p>
            <Link
              to="/register"
              className={buttonClass("primary", "mt-4 self-start")}
            >
              Jetzt registrieren
            </Link>
          </Card>
          <Card className="flex flex-col p-5">
            <h2 className="text-base font-semibold text-brand-blue">
              Sie sind bereits Trainer oder Dozent bei uns?
            </h2>
            <p className="mt-2 grow text-sm leading-relaxed text-ink">
              Registrieren Sie sich bitte ebenfalls und halten Sie Ihre
              Fachgebiete und Seminar-Agenden auf dem aktuellen Stand. Ein
              schneller Austausch von Informationen und Anfragen an einem Ort:
              „Mein IT-Schulungen.com“.
            </p>
            <Link
              to="/login"
              className={buttonClass("outline", "mt-4 self-start")}
            >
              Jetzt einloggen
            </Link>
          </Card>
        </div>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-brand-blue">
            Ihre Vorteile als freiberuflicher Trainer / Dozent bei
            IT-Schulungen.com
          </h2>
          <ol className="space-y-4">
            {trainerBenefits.map((benefit, index) => (
              <li key={benefit.title}>
                <Card className="flex gap-4 p-5">
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xs bg-brand-blue text-base font-bold text-white"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-brand-blue">
                      {benefit.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink">
                      {benefit.body}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </section>

        <div>
          <Link to="/register" className={buttonClass("primary")}>
            Jetzt als Trainer/Dozent registrieren
          </Link>
        </div>
      </div>
    </AboutLayout>
  );
}
