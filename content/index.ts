import { existsSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { type Locale, locales, pick } from "@/lib/i18n";
import * as background from "./background";
import { journey as rawJourney } from "./journey";
import { profile as rawProfile } from "./profile";
import { projects as rawProjects } from "./projects";
import { skillGroups as rawSkills } from "./skills";
import {
  educationSchema,
  experienceSchema,
  extraSchema,
  journeySchema,
  profileSchema,
  projectSchema,
  skillGroupSchema,
} from "./types";

/** Validates content at build time and stops the build with a readable message. */
function check<S extends z.ZodType>(locale: Locale, file: string, schema: S, data: unknown): z.output<S> {
  const result = schema.safeParse(pick(data, locale));
  if (result.success) return result.data;
  throw new Error(`\n\nContent error in content/${file} (language: ${locale})\n${z.prettifyError(result.error)}\n`);
}

function assertAsset(file: string, path: string) {
  if (!existsSync(join(process.cwd(), "public", path))) {
    throw new Error(`\n\nContent error in content/${file}\nFile not found: public${path}\n`);
  }
}

const newestFirst = <T extends { start: string }>(items: T[]) =>
  [...items].sort((a, b) => b.start.localeCompare(a.start));

function load(locale: Locale) {
  const profile = check(locale, "profile.ts", profileSchema, rawProfile);
  const skillGroups = check(locale, "skills.ts", z.array(skillGroupSchema), rawSkills);
  const journey = check(locale, "journey.ts", journeySchema, rawJourney);
  const education = newestFirst(check(locale, "background.ts", z.array(educationSchema), background.education));
  const experience = newestFirst(check(locale, "background.ts", z.array(experienceSchema), background.experience));
  const extras = check(locale, "background.ts", z.array(extraSchema), background.extras);

  /** Projects with an `order` come first, the others keep their position in the file. */
  const projects = check(locale, "projects.ts", z.array(projectSchema), rawProjects)
    .map((project, index) => ({ project, index }))
    .sort((a, b) => (a.project.order ?? Infinity) - (b.project.order ?? Infinity) || a.index - b.index)
    .map(({ project }) => project);

  const featuredProject = projects.find((p) => p.featured);

  for (const path of [profile.cv, profile.photo.src, profile.seo.image]) assertAsset("profile.ts", path);
  profile.universities?.forEach(({ logo }) => assertAsset("profile.ts", logo));

  const seen = new Set<string>();
  for (const p of projects) {
    if (seen.has(p.slug)) throw new Error(`\n\nContent error in content/projects.ts\nDuplicate slug: ${p.slug}\n`);
    seen.add(p.slug);
    p.featuredImages?.forEach((image) => assertAsset("projects.ts", image.src));
    p.images?.forEach((image) => assertAsset("projects.ts", image.src));
    if (p.cover && !p[p.cover.from]?.[p.cover.index]) {
      throw new Error(
        `\n\nContent error in content/projects.ts\n${p.slug}: cover points to ${p.cover.from}[${p.cover.index}], which does not exist\n`,
      );
    }
  }

  return { profile, skillGroups, journey, education, experience, extras, projects, featuredProject };
}

const content = Object.fromEntries(locales.map((locale) => [locale, load(locale)])) as Record<Locale, ReturnType<typeof load>>;

/** All the content of the site in one language. */
export const getContent = (locale: Locale) => content[locale];
