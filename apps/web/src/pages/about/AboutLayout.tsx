/**
 * Shared shell for every "Über uns" subpage: breadcrumb, page heading, optional
 * intro, an in-section sidebar and the page body. Keeps the twelve about pages
 * visually consistent without repeating layout markup.
 */
import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { Breadcrumb } from "../../components/ui";
import type { Crumb } from "../../components/ui";
import { de } from "../../i18n/de";
import { aboutNav } from "./aboutNav";

type AboutLayoutProps = {
  current: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
};

const sideLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block border-l-2 px-3 py-2 text-sm ${
    isActive
      ? "border-brand-orange bg-accent-soft font-semibold text-brand-blue"
      : "border-transparent text-ink hover:bg-accent-soft hover:text-brand-blue"
  }`;

export function AboutLayout({
  current,
  title,
  intro,
  children,
}: AboutLayoutProps) {
  const isLanding = current === de.about.title;
  const crumbs: Crumb[] = [
    { label: de.nav.catalog, to: "/" },
    isLanding
      ? { label: de.about.title }
      : { label: de.about.title, to: "/ueber-uns" },
  ];
  if (!isLanding) {
    crumbs.push({ label: current });
  }

  return (
    <div>
      <Breadcrumb items={crumbs} className="mb-4" />
      <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
        <aside className="lg:sticky lg:top-4 lg:self-start">
          <nav
            aria-label={de.about.title}
            className="rounded-xs border border-line bg-surface"
          >
            <p className="border-b border-line bg-surface-muted px-3 py-2 text-xs font-semibold tracking-wide text-ink-muted uppercase">
              {de.about.sectionNav}
            </p>
            {aboutNav.map((item) =>
              item.external ? (
                <a
                  key={item.to}
                  href={item.to}
                  target="_blank"
                  rel="noreferrer"
                  className="block border-l-2 border-transparent px-3 py-2 text-sm text-ink hover:bg-accent-soft hover:text-brand-blue"
                >
                  {item.label} <span aria-hidden>↗</span>
                </a>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={sideLinkClass}
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>
        </aside>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-brand-blue">{title}</h1>
          {intro ? (
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink">
              {intro}
            </div>
          ) : null}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
