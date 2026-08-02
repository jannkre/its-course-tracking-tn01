import { newsItems } from "../../content/about";
import { Card } from "../../components/ui";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

export function AboutNewsPage() {
  return (
    <AboutLayout
      current={de.about.pages.news}
      title="Aktuelles"
      intro={
        <p>
          Aktuelles aus dem Schulungszentrum und interessante Infos aus der
          Learning Welt.
        </p>
      }
    >
      <div className="space-y-4">
        {newsItems.map((item) => (
          <Card key={item.title} className="p-5">
            <h2 className="text-base font-semibold text-brand-blue">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">{item.body}</p>
            <p className="mt-3 text-sm font-semibold text-brand-orange-dark">
              {de.about.readMore}
            </p>
          </Card>
        ))}
      </div>
    </AboutLayout>
  );
}
