/**
 * Single source of truth for the "Über uns" section links, shared by the header
 * dropdown (App.tsx) and the in-section sidebar (AboutLayout). Order mirrors the
 * live it-schulungen.com dropdown.
 */
import { de } from "../../i18n/de";

export type AboutNavItem = {
  to: string;
  label: string;
  external?: boolean;
  /** Match the route exactly (used for the section landing page). */
  end?: boolean;
};

export const aboutNav: AboutNavItem[] = [
  { to: "/ueber-uns", label: de.about.pages.company, end: true },
  { to: "/ueber-uns/ansprechpartner", label: de.about.pages.contacts },
  { to: "/ueber-uns/partnerschaften", label: de.about.pages.partners },
  { to: "/ueber-uns/standorte", label: de.about.pages.locations },
  { to: "/ueber-uns/hotels", label: de.about.pages.hotels },
  { to: "/ueber-uns/trainer", label: de.about.pages.trainers },
  { to: "/ueber-uns/jobs", label: de.about.pages.jobs },
  { to: "/ueber-uns/aktuelles", label: de.about.pages.news },
  { to: "/ueber-uns/grundsaetze", label: de.about.pages.principles },
  { to: "/ueber-uns/studenten", label: de.about.pages.students },
  { to: "/ueber-uns/mein-account", label: de.about.pages.myAccount },
  { to: "/ueber-uns/wissensblog", label: de.about.pages.blog },
  {
    to: de.about.newsletterUrl,
    label: de.about.pages.newsletter,
    external: true,
  },
];
