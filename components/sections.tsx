import { MapPin, Plus } from "lucide-react";
import Image from "next/image";
import { getContent } from "@/content";
import type { Course, Profile, Project } from "@/content/types";
import { ui } from "@/content/ui";
import { buildStarMap, toStars } from "@/lib/constellation";
import type { Locale } from "@/lib/i18n";
import { Carousel } from "./carousel";
import { Chart } from "./chart";
import { Constellation } from "./constellation";
import { CopyEmail } from "./copy-email";
import { Metrics } from "./metrics";
import { PhotoGallery } from "./photo-gallery";
import { ProjectCard } from "./project-card";
import { ProjectVisual } from "./project-visual";
import { Badge, BulletList, ButtonLink, Chip, SectionHeading, Title } from "./ui";

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Section({ id, white, children }: { id: string; white?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`border-t border-border py-20 lg:py-28 ${white ? "bg-surface" : ""}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

/** University logos in one colour, joined by a line with one dot per step. */
function UniversityPath({ items }: { items: NonNullable<Profile["universities"]> }) {
  return (
    <ol className="uni-path relative mx-auto flex max-w-lg justify-between">
      {items.map(({ name, label, logo, width, height, next }, i) => (
        <li key={name} className="uni-step relative flex w-16 flex-col items-center" style={{ "--step": i / Math.max(items.length - 1, 1) } as React.CSSProperties}>
          <span className="flex h-12 items-center">
            <span
              role="img"
              aria-label={name}
              className="uni-logo block bg-accent"
              style={{ width: `${width}rem`, height: `${height}rem`, maskImage: `url(${logo})` }}
            />
          </span>
          <span
            aria-hidden
            className={`relative mt-3 size-[9px] rounded-full border-2 border-accent ${next ? "bg-background" : "bg-accent"}`}
          />
          <span aria-hidden className="mt-2 font-mono text-[11px] leading-4 text-muted">{label}</span>
        </li>
      ))}
    </ol>
  );
}

export function Hero({ locale, showProjects, showContact }: { locale: Locale; showProjects: boolean; showContact: boolean }) {
  const { profile } = getContent(locale);
  const { photo } = profile;
  const t = ui[locale];
  return (
    <section id="about" className="graph-paper relative isolate overflow-hidden pb-16 pt-12 sm:pt-16 lg:pb-20 lg:pt-10">
      {profile.universities && (
        <div className="container-page mb-10 lg:mb-12">
          <UniversityPath items={profile.universities} />
        </div>
      )}
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20">
        <div>
          <h1 className="text-[clamp(2.5rem,1.6rem+4vw,4.5rem)] font-semibold leading-none tracking-[-0.035em]">
            {profile.name}
          </h1>
          <p className="mt-5 text-balance text-xl font-medium leading-snug tracking-[-0.015em] sm:text-2xl">{profile.tagline}</p>
          <div className="mt-7 grid max-w-xl gap-4 leading-[1.7] text-muted">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {profile.availability && (
            <p className="mt-7 max-w-xl border-l-2 border-accent pl-3.5 text-sm leading-relaxed">{profile.availability}</p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            {showProjects && (
              <ButtonLink locale={locale} href="/#projects" variant="primary" arrow="right">
                {t.exploreWork}
              </ButtonLink>
            )}
            <ButtonLink locale={locale} href={profile.cv} arrow="out">
              {t.viewCv}
            </ButtonLink>
            {showContact && <ButtonLink locale={locale} href="/#contact">{t.contact}</ButtonLink>}
          </div>
          <p className="mt-9 font-mono text-xs text-muted">{profile.location}</p>
        </div>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading="eager"
          fetchPriority="high"
          className="mx-auto aspect-[4/5] w-full max-w-sm rounded border border-border object-cover shadow-[0_12px_40px_-16px_rgb(17_24_32/0.25)]"
        />
      </div>
    </section>
  );
}

export function Focus({ locale }: { locale: Locale }) {
  const { profile } = getContent(locale);
  return (
    <Section id="focus">
      <SectionHeading {...profile.headings.focus} />
      <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {profile.focusAreas.map((area, i) => (
          <li key={area.title} data-reveal style={stagger(i)} className="border-l border-border pl-6">
            <h3 className="text-lg font-semibold tracking-[-0.01em]">{area.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">{area.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Featured({ locale, project }: { locale: Locale; project: Project }) {
  const t = ui[locale];
  const chart = project.charts?.[0];
  return (
    <Section id="featured" white>
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div data-reveal className="max-w-3xl">
          <p className="eyebrow text-accent">{t.featuredProject}</p>
          <h2 className="heading-2 mb-5 mt-4"><Title>{project.title}</Title></h2>
          {project.badge && <Badge>{project.badge}</Badge>}
          <p className="mt-5 text-lg leading-[1.7] text-muted">{project.summary}</p>
        </div>
        {project.featuredImages && (
          <div data-reveal className="w-full max-w-sm shrink-0 lg:w-88">
            <PhotoGallery locale={locale} images={project.featuredImages} />
          </div>
        )}
      </div>
      {project.metrics && (
        <div className="mt-10">
          <Metrics locale={locale} items={project.metrics} />
        </div>
      )}
      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          {project.scope && (
            <div data-reveal className="mb-10">
              <h3 className="eyebrow mb-4 text-muted">{t.projectScope}</h3>
              <BulletList items={project.scope} columns />
            </div>
          )}
          {project.contributions && (
            <div data-reveal className="mb-10">
              <h3 className="eyebrow mb-4 text-muted">{t.contributions}</h3>
              <BulletList items={project.contributions} muted />
            </div>
          )}
          <ButtonLink locale={locale} href={`/projects/${project.slug}/`} variant="primary" arrow="right">
            {t.readCaseStudy}
          </ButtonLink>
        </div>
        <div>
          {chart ? <Chart locale={locale} chart={chart} /> : <ProjectVisual locale={locale} project={project} />}
        </div>
      </div>
    </Section>
  );
}

export function Projects({ locale }: { locale: Locale }) {
  const { profile, projects } = getContent(locale);
  const { headings } = profile;
  return (
    <Section id="projects">
      <SectionHeading {...headings.projects} intro={undefined} />
      {projects.length > 1 && headings.projects.intro && (
        <p className="carousel-ui mt-4 text-muted">{headings.projects.intro}</p>
      )}
      <div className="mt-10">
        <Carousel locale={locale} titles={projects.map((p) => p.title)}>
          {projects.map((project, i) => (
            <ProjectCard locale={locale} key={project.slug} project={project} number={i + 1} />
          ))}
        </Carousel>
      </div>
    </Section>
  );
}

type EntryProps = { title: string; subtitle: string; dates: string; place: string; tag?: string; children?: React.ReactNode };

function TimelineEntry({ title, subtitle, dates, place, tag, children }: EntryProps) {
  return (
    <li data-reveal className="border-t border-border py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h4 className="text-lg font-semibold tracking-[-0.01em]">{title}</h4>
        <p className="font-mono text-xs text-muted">{dates}</p>
      </div>
      <p className="mt-1.5 text-[15px] text-accent">{subtitle}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted">
        {place}
        {tag && <Chip>{tag}</Chip>}
      </div>
      {children}
    </li>
  );
}

function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul className="grid gap-x-8 text-sm sm:grid-cols-2">
      {courses.map(({ name, grade }) => (
        <li key={name} className="flex items-baseline justify-between gap-4 border-b border-border py-2.5">
          {name}
          {grade && <span className="shrink-0 whitespace-nowrap font-mono text-xs tabular-nums text-accent">{grade}</span>}
        </li>
      ))}
    </ul>
  );
}

export function Background({ locale }: { locale: Locale }) {
  const { education, experience, extras, profile } = getContent(locale);
  const t = ui[locale];
  const columnTitle = "mb-6 text-sm font-semibold uppercase tracking-wide";
  return (
    <Section id="background">
      <SectionHeading {...profile.headings.background} />
      <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-16">
        {education.length > 0 && (
          <div>
            <h3 className={columnTitle}>{t.education}</h3>
            <ul>
              {education.map((item) => (
                <TimelineEntry
                  key={item.school + item.start}
                  title={item.school}
                  subtitle={item.degree}
                  dates={item.dates}
                  place={item.place}
                  tag={item.tag}
                >
                  {item.details && (
                    <div className="mt-4">
                      <BulletList items={item.details} muted />
                    </div>
                  )}
                  {item.coursework && (
                    <>
                      <h5 className="eyebrow mb-1 mt-6 text-muted">{t.coursework}</h5>
                      <CourseList courses={item.coursework} />
                      {item.moreCoursework && (
                        <details className="group mt-5">
                          <summary className="inline-flex h-10 cursor-pointer list-none items-center gap-2 rounded border border-border px-4 text-sm font-medium transition-colors hover:border-accent-soft hover:bg-surface [&::-webkit-details-marker]:hidden">
                            <Plus aria-hidden size={14} className="transition-transform group-open:rotate-45" />
                            <span className="group-open:hidden">{t.allCoursework}</span>
                            <span className="hidden group-open:inline">{t.fewerCourses}</span>
                          </summary>
                          <div className="mt-3">
                            <CourseList courses={item.moreCoursework} />
                          </div>
                        </details>
                      )}
                      {item.gradeNote && <p className="mt-3 text-xs leading-relaxed text-muted">{item.gradeNote}</p>}
                    </>
                  )}
                </TimelineEntry>
              ))}
            </ul>
          </div>
        )}
        <div>
          {experience.length > 0 && (
            <>
              <h3 className={columnTitle}>{t.experience}</h3>
              <ul>
                {experience.map((item) => (
                  <TimelineEntry
                    key={item.organisation + item.start}
                    title={item.organisation}
                    subtitle={item.role}
                    dates={item.dates}
                    place={item.place}
                    tag={item.tag}
                  >
                    <p className="mt-4 text-[15px] leading-[1.7] text-muted">{item.description}</p>
                  </TimelineEntry>
                ))}
              </ul>
            </>
          )}
          {extras.length > 0 && (
            <div className="mt-8">
              <h3 className={columnTitle}>{t.beyondWork}</h3>
              <ul>
                {extras.map((item) => (
                  <li key={item.title} data-reveal className="border-t border-border py-5">
                    <h4 className="text-[15px] font-semibold">{item.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-6">
            <ButtonLink locale={locale} href={profile.cv} arrow="out">
              {t.viewFullCv}
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Skills({ locale }: { locale: Locale }) {
  const { profile, skillGroups } = getContent(locale);
  const { eyebrow, title, intro } = profile.headings.skills;
  const fields = skillGroups.filter((group) => !group.plain);
  const plain = skillGroups.filter((group) => group.plain);
  return (
    <section
      id="skills"
      className="on-dark overflow-hidden border-t border-border bg-dark-surface py-12 text-dark-foreground lg:py-14"
    >
      <div className="container-page">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-dark-muted">{eyebrow}</p>
          <h2 className="heading-2 mt-3">{title}</h2>
          {intro && <p className="mt-3 leading-relaxed text-dark-muted">{intro}</p>}
        </div>
        {fields.length > 0 && (
          <div className="mt-8 grid gap-x-10 gap-y-8 lg:mt-10 lg:flex lg:flex-wrap">
            {fields.map((group) => {
              const stars = toStars([group]);
              // Short lists get a narrower map.
              const small = stars.length <= 6;
              return (
                <div key={group.title} className={small ? "lg:flex-[3_1_11rem]" : "lg:flex-[5_1_20rem]"}>
                  <h3 className="mb-4 border-b border-dark-border pb-2.5 font-semibold">{group.title}</h3>
                  <Constellation
                    stars={stars}
                    wide={buildStarMap(stars, { columns: small ? 2 : 3, cellWidth: 140, cellHeight: 68, jitterX: 0.08, jitterY: 0.05, fill: "rows" })}
                    compact={buildStarMap(stars, { columns: 3, cellWidth: 109, cellHeight: 54, jitterX: 0.04, jitterY: 0.02, fill: "rows" })}
                  />
                </div>
              );
            })}
          </div>
        )}
        {plain.map((group) => (
          <div key={group.title} data-reveal className="mt-8 flex flex-wrap items-baseline justify-center gap-x-6 gap-y-1">
            <h3 className="eyebrow text-dark-muted">{group.title}</h3>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-[15px]">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Status({ locale, showContact }: { locale: Locale; showContact: boolean }) {
  const { profile } = getContent(locale);
  const { headings, links } = profile;
  const t = ui[locale];
  return (
    <section className="graph-paper graph-paper-dark on-dark relative isolate bg-dark py-20 text-dark-foreground lg:py-28">
      <div className="container-page grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
        <div data-reveal>
          <p className="eyebrow text-dark-muted">{headings.status.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">{headings.status.title}</h2>
        </div>
        <div data-reveal>
          <div className="grid max-w-2xl gap-4 text-lg leading-relaxed text-dark-muted sm:text-xl">
            {profile.status.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink locale={locale} href={profile.cv} variant="light" arrow="out">
              {t.viewCv}
            </ButtonLink>
            {showContact && (
              <ButtonLink locale={locale} href="/#contact" variant="dark">
                {t.contact}
              </ButtonLink>
            )}
            <ButtonLink locale={locale} href={links.linkedin} variant="dark" arrow="out">
              LinkedIn
            </ButtonLink>
            <ButtonLink locale={locale} href={links.github} variant="dark" arrow="out">
              GitHub
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const { profile } = getContent(locale);
  const { headings, links } = profile;
  const t = ui[locale];
  const { eyebrow, title, intro } = headings.contact;
  return (
    <section
      id="contact"
      className="graph-paper graph-paper-dark on-dark relative isolate border-t border-dark-border bg-dark-surface py-24 text-dark-foreground lg:py-32"
    >
      <div data-reveal className="container-page">
        <p className="eyebrow text-dark-muted">{eyebrow}</p>
        <h2 className="heading-2 mt-4 lg:text-6xl">{title}</h2>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-[1.7] text-dark-muted">{intro}</p>}
        <div className="mt-10">
          <CopyEmail locale={locale} email={profile.email} />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ButtonLink locale={locale} href={links.linkedin} variant="dark" arrow="out">
            LinkedIn
          </ButtonLink>
          <ButtonLink locale={locale} href={links.github} variant="dark" arrow="out">
            GitHub
          </ButtonLink>
          <ButtonLink locale={locale} href={profile.cv} variant="dark" arrow="out">
            {t.viewCv}
          </ButtonLink>
        </div>
        <p className="mt-10 flex items-center gap-2 font-mono text-xs text-dark-muted">
          <MapPin aria-hidden size={14} />
          {profile.location}
        </p>
      </div>
    </section>
  );
}
