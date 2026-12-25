import { featuredProject, journey, profile, projects } from "@/content";

const { show } = profile;

/** Sections that are switched on and have something to show. */
export const visible = {
  ...show,
  featured: show.featured && Boolean(featuredProject),
  projects: show.projects && projects.length > 0,
  journey: show.journey && journey.stops.length > 0,
};

export const navLinks = [
  { id: "about", label: "About", on: true },
  { id: "projects", label: "Projects", on: visible.projects },
  { id: "international", label: "International", on: visible.journey },
  { id: "background", label: "Background", on: visible.background },
  { id: "contact", label: "Contact", on: visible.contact },
]
  .filter((link) => link.on)
  .map(({ id, label }) => ({ id, label }));
