import { z } from "zod";

/** Text shown on the site. Rejects empty strings and long dashes (house style). */
const text = z
  .string()
  .trim()
  .min(1, "must not be empty")
  .refine((s) => !/[\u2013\u2014]/.test(s), "use a comma, a colon or 'to' instead of a long dash");

const isoMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "use the format YYYY-MM, for example 2027-02");
const assetPath = z.string().startsWith("/", "must start with / and be a path inside /public");

/* ---------- Projects ---------- */

const chartValue = z.number().min(0);

/** One bar per row. Use `value` for a bar from zero, or `from` + `to` for a range. */
const barChart = z.strictObject({
  kind: z.literal("bars"),
  title: text,
  axisLabel: text,
  max: z.number().positive(),
  ticks: z.array(chartValue).min(2),
  decimals: z.number().int().min(0).max(3).default(2),
  rows: z
    .array(
      z.union([
        z.strictObject({ label: text, value: chartValue, highlight: z.boolean().optional() }),
        z.strictObject({ label: text, from: chartValue, to: chartValue, highlight: z.boolean().optional() }),
      ]),
    )
    .min(1),
  caption: text,
});

/** Two bars per row, for example share of customers against share of revenue. */
const pairedChart = z.strictObject({
  kind: z.literal("paired"),
  title: text,
  axisLabel: text,
  max: z.number().positive(),
  ticks: z.array(chartValue).min(2),
  series: z.tuple([text, text]),
  /** Printed after each value. */
  unit: z.string().default("%"),
  decimals: z.number().int().min(0).max(3).default(0),
  rows: z.array(z.strictObject({ label: text, values: z.tuple([chartValue, chartValue]) })).min(1),
  caption: text,
});

export const chartSchema = z.discriminatedUnion("kind", [barChart, pairedChart]);

const tableSchema = z
  .strictObject({
    title: text,
    columns: z.array(text).min(2),
    /** First cell is the row name. Every row needs one cell per column. */
    rows: z.array(z.strictObject({ cells: z.array(text), highlight: z.boolean().optional() })).min(1),
    caption: text.optional(),
  })
  .refine((t) => t.rows.every((r) => r.cells.length === t.columns.length), "every row needs one cell per column");

const imageSchema = z.strictObject({
  src: assetPath,
  alt: text,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  caption: text.optional(),
});

const projectImageSchema = imageSchema.extend({
  /** For an animated `src`: the still image shown to people who turned animations off. */
  still: assetPath.optional(),
  /** Where the image goes in the case study. Results if left out. */
  section: z.enum(["problem", "approach", "results"]).default("results"),
  /** Approach only: show the image above the text instead of below it. */
  aboveText: z.boolean().optional(),
});

export const projectSchema = z.strictObject({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase letters, numbers and hyphens only"),
  title: text,
  tags: z.array(text).min(1),
  summary: text,
  role: text,
  date: text,
  stack: z.array(text).min(1),
  /** Case-study sections. Each string is a paragraph or a bullet. */
  problem: z.array(text).min(1),
  approach: z.array(text).min(1),
  results: z.array(text).optional(),
  learned: z.array(text).optional(),
  /** Questions the project set out to answer, with a short answer each. */
  findings: z.array(z.strictObject({ topic: text, question: text, answer: text })).optional(),
  table: tableSchema.optional(),
  limits: z.array(text).optional(),
  /** Optional extras: a missing field hides its block. */
  featured: z.boolean().optional(),
  /** Square photos next to the title in the featured section. With more than one, they change on their own. */
  featuredImages: z.array(imageSchema).min(1).optional(),
  order: z.number().optional(),
  badge: text.optional(),
  scope: z.array(text).optional(),
  contributions: z.array(text).optional(),
  pipeline: z.array(text).optional(),
  metrics: z.array(z.strictObject({ value: text, label: text })).optional(),
  charts: z.array(chartSchema).optional(),
  images: z.array(projectImageSchema).optional(),
  /** What the carousel shows: position (from 0) in `charts` or `images`. */
  cover: z.strictObject({ from: z.enum(["charts", "images"]), index: z.number().int().min(0) }).optional(),
  repo: z.url().optional(),
  demoUrl: z.url().optional(),
});

/* ---------- Background ---------- */

const timelineBase = {
  start: isoMonth,
  /** The dates as they appear on the page. */
  dates: text,
  place: text,
  tag: text.optional(),
};

const courseSchema = z.strictObject({ name: text, grade: text.optional() });

export const educationSchema = z.strictObject({
  ...timelineBase,
  school: text,
  degree: text,
  details: z.array(text).optional(),
  coursework: z.array(courseSchema).optional(),
  /** The other courses, shown by the "See all coursework" button. */
  moreCoursework: z.array(courseSchema).optional(),
  /** Explains the grading scale, below the coursework. */
  gradeNote: text.optional(),
});

export const experienceSchema = z.strictObject({
  ...timelineBase,
  organisation: text,
  role: text,
  description: text,
});

export const extraSchema = z.strictObject({ title: text, description: text });

/* ---------- International journey ---------- */

export const journeySchema = z.strictObject({
  metrics: z.array(z.strictObject({ value: text, label: text })).optional(),
  stops: z.array(
    z.strictObject({
      city: text,
      country: text,
      dates: text,
      role: text,
      /** One sentence: what this place taught me. */
      lesson: text,
      text,
      /** Small extra fact under the text. */
      note: text.optional(),
      /** A stop that has not started yet: its dot is empty. */
      next: z.boolean().optional(),
    }),
  ),
});

/* ---------- Skills ---------- */

export const skillGroupSchema = z.strictObject({
  title: text,
  items: z.array(text).min(1),
  /** Shown as a simple line under the star maps instead of as one of them, e.g. spoken languages. */
  plain: z.boolean().optional(),
});

/* ---------- Profile ---------- */

const sectionIntro = z.strictObject({ eyebrow: text, title: text, intro: text.optional() });

export const profileSchema = z.strictObject({
  name: text,
  /** The path above the name, in order. Logos are one-colour shapes on a transparent background: the site colours them. */
  universities: z
    .array(
      z.strictObject({
        name: text,
        /** Short name under the logo. */
        label: text,
        logo: assetPath,
        /** Size on the page, in rem. */
        width: z.number().positive(),
        height: z.number().positive(),
        /** Not started yet: its dot is empty. */
        next: z.boolean().optional(),
      }),
    )
    .optional(),
  tagline: text,
  bio: z.array(text).min(1),
  availability: text.optional(),
  location: text,
  photo: imageSchema,
  email: z.email(),
  cv: assetPath,
  links: z.strictObject({ linkedin: z.url(), github: z.url() }),
  seo: z.strictObject({ url: z.url(), title: text, description: text, image: assetPath }),
  /** Set a section to false to hide it, together with its menu link. */
  show: z.strictObject({
    focus: z.boolean(),
    featured: z.boolean(),
    projects: z.boolean(),
    journey: z.boolean(),
    background: z.boolean(),
    skills: z.boolean(),
    status: z.boolean(),
    contact: z.boolean(),
  }),
  headings: z.strictObject({
    focus: sectionIntro,
    projects: sectionIntro,
    journey: sectionIntro,
    background: sectionIntro,
    skills: sectionIntro,
    status: sectionIntro,
    contact: sectionIntro,
  }),
  focusAreas: z.array(z.strictObject({ title: text, description: text })),
  status: z.array(text),
});

export type ProjectInput = z.input<typeof projectSchema>;
export type Project = z.output<typeof projectSchema>;
export type Chart = z.output<typeof chartSchema>;
export type ResultsTable = z.output<typeof tableSchema>;
export type SiteImage = z.output<typeof imageSchema>;
export type ProjectImage = z.output<typeof projectImageSchema>;
export type Education = z.output<typeof educationSchema>;
export type Course = z.output<typeof courseSchema>;
export type Experience = z.output<typeof experienceSchema>;
export type Extra = z.output<typeof extraSchema>;
export type Journey = z.output<typeof journeySchema>;
export type SkillGroup = z.output<typeof skillGroupSchema>;
export type Profile = z.output<typeof profileSchema>;
