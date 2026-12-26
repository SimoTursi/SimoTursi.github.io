import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import type { Project } from "@/content/types";
import { ui } from "@/content/ui";
import { type Locale, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { Chart } from "./chart";
import { Metrics } from "./metrics";
import { Pipeline } from "./pipeline";
import { ProjectImage } from "./project-visual";
import { ResultsTable } from "./results-table";
import { RevealObserver } from "./reveal";
import { Badge, BulletList, ButtonLink, Title } from "./ui";

type Props = { params: Promise<{ slug: string }> };

const findProject = async (locale: Locale, params: Props["params"]) => {
  const { slug } = await params;
  return getContent(locale).projects.find((p) => p.slug === slug) ?? notFound();
};

/** What a route needs to show the case studies in one language. */
export const caseStudyRoute = (locale: Locale) => ({
  generateStaticParams: () => getContent(locale).projects.map(({ slug }) => ({ slug })),
  generateMetadata: async ({ params }: Props) => {
    const { slug, title, summary } = await findProject(locale, params);
    return pageMetadata(locale, { path: `/projects/${slug}/`, type: "article", title, description: summary });
  },
  Page: async ({ params }: Props) => <CaseStudy locale={locale} project={await findProject(locale, params)} />,
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-border py-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
      <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

type Images = NonNullable<Project["images"]>;

function Figures({ locale, images }: { locale: Locale; images: Images }) {
  if (images.length === 0) return null;
  return (
    <div className="mt-10 grid gap-10">
      {images.map((image) => (
        <ProjectImage locale={locale} key={image.src} image={image} />
      ))}
    </div>
  );
}

function CaseStudy({ locale, project }: { locale: Locale; project: Project }) {
  const { projects } = getContent(locale);
  const t = ui[locale];
  const { charts, results, learned, findings, table, limits, repo, demoUrl } = project;
  const imagesIn = (section: Images[number]["section"]) => project.images?.filter((i) => i.section === section) ?? [];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article>
      <header className="container-page pb-14 pt-10 lg:pb-20 lg:pt-14">
        <Link href={localePath(locale, "/#projects")} className="group inline-flex items-center gap-2 py-2 text-sm text-muted hover:text-foreground">
          <ArrowLeft aria-hidden size={15} className="transition-transform group-hover:-translate-x-0.5" />
          {t.backToProjects}
        </Link>
        <p className="eyebrow mt-10 text-accent">{project.tags.join(" · ")}</p>
        <h1 className="mt-4 max-w-4xl text-balance text-[clamp(2.1rem,1.5rem+2.8vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          <Title>{project.title}</Title>
        </h1>
        {project.badge && (
          <div className="mt-6">
            <Badge>{project.badge}</Badge>
          </div>
        )}
        <p className="mt-6 max-w-3xl text-lg leading-[1.7] text-muted">{project.summary}</p>
        <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-5 text-sm">
          {[
            [t.role, project.role],
            [t.date, project.date],
            [t.stack, project.stack.join(", ")],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="font-mono text-xs text-muted">{term}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="border-t border-border bg-surface">
        <div className="container-page pb-10 pt-14">
          {project.metrics && (
            <div className="mb-14">
              <Metrics locale={locale} items={project.metrics} />
            </div>
          )}

          <Block title={t.problem}>
            <div className="grid max-w-3xl gap-4 leading-[1.75] text-muted">
              {project.problem.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Figures locale={locale} images={imagesIn("problem")} />
          </Block>

          <Block title={t.approach}>
            {project.pipeline && (
              <div className="mb-10">
                <Pipeline steps={project.pipeline} />
              </div>
            )}
            {imagesIn("approach").filter((i) => i.aboveText).map((image) => (
              <div key={image.src} className="mb-10">
                <ProjectImage locale={locale} image={image} />
              </div>
            ))}
            <div className="max-w-3xl">
              <BulletList items={project.approach} muted />
            </div>
            <Figures locale={locale} images={imagesIn("approach").filter((i) => !i.aboveText)} />
          </Block>

          {(results || findings || charts || table || imagesIn("results").length > 0) && (
            <Block title={t.results}>
              {results && (
                <div className="max-w-3xl">
                  <BulletList items={results} muted />
                </div>
              )}
              {findings && (
                <dl className="mt-10 grid gap-8 md:grid-cols-3">
                  {findings.map(({ topic, question, answer }) => (
                    <div key={topic} data-reveal className="border-l border-border pl-5">
                      <dt>
                        <span className="eyebrow block text-accent">{topic}</span>
                        <span className="mt-3 block text-[15px] font-semibold leading-snug">{question}</span>
                      </dt>
                      <dd className="mt-3 text-sm leading-[1.7] text-muted">{answer}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {charts && (
                <div className={`mt-10 grid items-start gap-6 ${charts.length > 1 ? "xl:grid-cols-2" : "max-w-xl"}`}>
                  {charts.map((chart) => (
                    <Chart locale={locale} key={chart.title} chart={chart} />
                  ))}
                </div>
              )}
              {table && (
                <div className="mt-10">
                  <ResultsTable locale={locale} table={table} />
                </div>
              )}
              <Figures locale={locale} images={imagesIn("results")} />
            </Block>
          )}

          {limits && (
            <Block title={t.limits}>
              <div className="max-w-3xl">
                <BulletList items={limits} muted />
              </div>
            </Block>
          )}

          {learned && (
            <Block title={t.learned}>
              <div className="max-w-3xl">
                <BulletList items={learned} muted />
              </div>
            </Block>
          )}

          {(repo || demoUrl) && (
            <Block title={t.links}>
              <div className="flex flex-wrap gap-3">
                {repo && (
                  <ButtonLink locale={locale} href={repo} variant="primary" arrow="out">
                    {t.codeOnGithub}
                  </ButtonLink>
                )}
                {demoUrl && (
                  <ButtonLink locale={locale} href={demoUrl} arrow="out">
                    {t.liveDemo}
                  </ButtonLink>
                )}
              </div>
            </Block>
          )}
        </div>
      </div>

      {next !== project && (
        <nav aria-label={t.moreProjects} className="border-t border-border">
          <Link href={localePath(locale, `/projects/${next.slug}/`)} className="container-page group block py-12">
            <span className="eyebrow text-muted">{t.nextProject}</span>
            <span className="mt-2 block text-2xl font-semibold tracking-[-0.02em] group-hover:underline">{next.title}</span>
          </Link>
        </nav>
      )}
      <RevealObserver />
    </article>
  );
}
