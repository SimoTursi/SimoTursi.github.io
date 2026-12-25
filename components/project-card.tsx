import type { Project } from "@/content/types";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { ProjectVisual } from "./project-visual";
import { ButtonLink, Chip, Title } from "./ui";

export function ProjectCard({ locale, project, number }: { locale: Locale; project: Project; number: number }) {
  const t = ui[locale];
  const cover = project.cover?.from === "images" ? project.images?.[project.cover.index] : undefined;
  // Very wide images, such as diagrams, get more room to stay readable.
  const columns = cover && cover.width / cover.height > 2.4 ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-2";

  return (
    <article
      className={`grid h-full content-start items-center gap-8 rounded border border-border bg-surface p-5 sm:p-8 lg:content-stretch lg:gap-12 lg:p-10 ${columns}`}
    >
      <div>
        <p className="font-mono text-5xl font-medium tracking-tight text-accent lg:text-6xl">
          {String(number).padStart(2, "0")}
        </p>
        <p className="mt-5 font-mono text-xs leading-relaxed text-muted">{project.tags.join(" · ")}</p>
        <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em]"><Title>{project.title}</Title></h3>
        <p className="mt-4 text-[15px] leading-[1.7] text-muted">{project.summary}</p>
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 text-sm">
          {[
            [t.role, project.role],
            [t.date, project.date],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="font-mono text-xs text-muted">{term}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.tools}>
          {project.stack.map((tool) => (
            <li key={tool}>
              <Chip>{tool}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <ButtonLink locale={locale} href={`/projects/${project.slug}/`} variant="primary" arrow="right">
            {t.viewCaseStudy}<span className="sr-only">: {project.title}</span>
          </ButtonLink>
        </div>
      </div>
      <ProjectVisual locale={locale} project={project} />
    </article>
  );
}
