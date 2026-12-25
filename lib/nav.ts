import { getContent } from "@/content";
import { ui } from "@/content/ui";
import type { Locale } from "./i18n";

/** Sections that are switched on and have something to show. */
export function getVisible(locale: Locale) {
  const { featuredProject, journey, profile, projects } = getContent(locale);
  const { show } = profile;
  return {
    ...show,
    featured: show.featured && Boolean(featuredProject),
    projects: show.projects && projects.length > 0,
    journey: show.journey && journey.stops.length > 0,
  };
}

export function getNavLinks(locale: Locale) {
  const visible = getVisible(locale);
  const { nav } = ui[locale];
  return [
    { id: "about", label: nav.about, on: true },
    { id: "projects", label: nav.projects, on: visible.projects },
    { id: "international", label: nav.international, on: visible.journey },
    { id: "background", label: nav.background, on: visible.background },
    { id: "contact", label: nav.contact, on: visible.contact },
  ]
    .filter((link) => link.on)
    .map(({ id, label }) => ({ id, label }));
}
