import type { Hotel } from "../../content/about";
import {
  featuredHotels,
  hotelLocationCities,
  nearbyHotels,
} from "../../content/about";
import { Card } from "../../components/ui";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

function HotelContact({ hotel }: { hotel: Hotel }) {
  return (
    <dl className="mt-3 space-y-1 text-sm text-ink">
      {hotel.phone ? (
        <div className="flex gap-2">
          <dt className="text-ink-muted">Telefon:</dt>
          <dd>{hotel.phone}</dd>
        </div>
      ) : null}
      {hotel.email ? (
        <div className="flex gap-2">
          <dt className="text-ink-muted">E-Mail:</dt>
          <dd className="break-all">{hotel.email}</dd>
        </div>
      ) : null}
      {hotel.web ? (
        <div className="flex gap-2">
          <dt className="text-ink-muted">Internet:</dt>
          <dd className="break-all">{hotel.web}</dd>
        </div>
      ) : null}
    </dl>
  );
}

export function AboutHotelsPage() {
  return (
    <AboutLayout
      current={de.about.pages.hotels}
      title="Hotels in Nürnberg"
      intro={
        <>
          <p>
            Für unsere Schulungsteilnehmer haben wir eine Auswahl an
            Übernachtungsmöglichkeiten zusammengestellt. Gerne unterstützen wir
            Sie bei der Planung Ihrer Anreise, bei Hotelreservierungen und
            weiteren Wünschen.
          </p>
        </>
      }
    >
      <div className="space-y-10">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-brand-blue">
            Hotels in Nürnberg mit Sonderkonditionen für New Elements
          </h2>
          <div className="space-y-4">
            {featuredHotels.map((hotel) => (
              <Card key={hotel.name} className="p-5">
                <p className="text-base font-semibold text-brand-blue">
                  {hotel.name}
                </p>
                <address className="mt-1 text-sm text-ink not-italic">
                  {hotel.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <HotelContact hotel={hotel} />
                <p className="mt-3 text-sm font-medium text-ink">
                  Entfernung zu unserem Trainingcenter: {hotel.distance}
                </p>
                {hotel.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-ink">
                    {hotel.description}
                  </p>
                ) : null}
                {hotel.price ? (
                  <p className="mt-3 text-sm font-semibold text-brand-green-dark">
                    {hotel.price}
                  </p>
                ) : null}
                {hotel.note ? (
                  <p className="mt-1 text-sm text-ink-muted">
                    Info: {hotel.note}
                  </p>
                ) : null}
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-brand-blue">
            Weitere Hotels in Nürnberg in der Nähe von New Elements
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {nearbyHotels.map((hotel) => (
              <li key={hotel.name}>
                <Card className="h-full p-4">
                  <p className="text-sm font-semibold text-brand-blue">
                    {hotel.name}
                  </p>
                  <address className="mt-1 text-sm text-ink not-italic">
                    {hotel.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <HotelContact hotel={hotel} />
                  <p className="mt-2 text-sm text-ink-muted">
                    Entfernung zu unserem Trainingcenter: {hotel.distance}
                  </p>
                  {hotel.price ? (
                    <p className="mt-1 text-sm font-semibold text-brand-green-dark">
                      {hotel.price}
                    </p>
                  ) : null}
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-blue">
            Tourismuszentrale Nürnberg
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            Gerne hilft Ihnen die Tourismuszentrale in Nürnberg bei der
            Hotelsuche weiter.
          </p>
          <dl className="mt-2 space-y-1 text-sm text-ink">
            <div className="flex gap-2">
              <dt className="text-ink-muted">Telefon:</dt>
              <dd>+49 911 2336-121 oder -122</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-ink-muted">Internet:</dt>
              <dd className="break-all">https://tourismus.nuernberg.de/</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-ink-muted">E-Mail:</dt>
              <dd className="break-all">tourismus[at]nuernberg.de</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-brand-blue">
            Hotels für unsere Standorte in ganz Deutschland
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            Für Hotels an unseren anderen Standorten nutzen Sie bitte die
            Schulungszentren an folgenden Standorten:
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {hotelLocationCities.map((city) => (
              <li
                key={city}
                className="rounded-xs border border-line bg-surface px-3 py-1 text-sm text-ink"
              >
                {city}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AboutLayout>
  );
}
