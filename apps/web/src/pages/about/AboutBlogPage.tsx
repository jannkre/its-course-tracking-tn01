import { blogPosts } from "../../content/about";
import { Card } from "../../components/ui";
import { de } from "../../i18n/de";
import { AboutLayout } from "./AboutLayout";

export function AboutBlogPage() {
  return (
    <AboutLayout
      current={de.about.pages.blog}
      title="Unser Wissensblog für Sie!"
      intro={
        <>
          <p>
            In unserem Wissensblog informieren wir Sie zu Wissenswertes aus den
            Bereichen IT-Schulung, Coding Bootcamps, Weiterbildung und
            Zertifizierung. Wir wollen Ihnen dabei helfen, sich in der sich
            ständig verändernden IT-Welt zurechtzufinden und Ihre Karriere
            voranzutreiben. Unsere Blogbeiträge bieten Ihnen einen Überblick
            über aktuelle Trends und Entwicklungen sowie
            Hintergrundinformationen zu verschiedenen IT-Themen. Wir stellen
            Ihnen auch neue Schulungsangebote und Coding Bootcamps vor und
            informieren Sie über aktuelle Zertifizierungen.
          </p>
          <p>Lesen Sie jetzt weiter und erfahren Sie mehr über die IT-Welt!</p>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {blogPosts.map((post) => (
          <Card key={post.title} className="flex h-full flex-col p-5">
            <h2 className="text-base font-semibold text-brand-blue">
              {post.title}
            </h2>
            <p className="mt-2 grow text-sm leading-relaxed text-ink">
              {post.excerpt}
            </p>
            <p className="mt-3 text-sm font-semibold text-brand-orange-dark">
              {de.about.readMore}
            </p>
          </Card>
        ))}
      </div>
    </AboutLayout>
  );
}
