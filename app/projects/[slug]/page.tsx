import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Chart } from "@/components/chart";
import { Metrics } from "@/components/metrics";
import { Pipeline } from "@/components/pipeline";
import { ProjectImage } from "@/components/project-visual";
import { ResultsTable } from "@/components/results-table";
import { RevealObserver } from "@/components/reveal";
import { Badge, BulletList, ButtonLink, Title } from "@/components/ui";
import { profile, projects } from "@/content";
import type { Project } from "@/content/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const findProject = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, title, summary } = await findProject(params);
  const url = `/projects/${slug}/`;
  const images = [profile.seo.image];
  return {
    title,
    description: summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, siteName: profile.name, title, description: summary, images },
    twitter: { card: "summary_large_image", title, description: summary, images },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-border py-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 lg:py-16">
      <h2 className="text-2xl font-semibold tracking-[-0.02em]">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

type Images = NonNullable<Project["images"]>;

function Figures({ images }: { images: Images }) {
  if (images.length === 0) return null;
  return (
    <div className="mt-10 grid gap-10">
      {images.map((image) => (
        <ProjectImage key={image.src} image={image} />
      ))}
    </div>
  );
}

export default async function CaseStudy({ params }: Props) {
  const project = await findProject(params);
  const { charts, results, learned, findings, table, limits, repo, demoUrl } = project;
  const imagesIn = (section: Images[number]["section"]) => project.images?.filter((i) => i.section === section) ?? [];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article>
      <header className="container-page pb-14 pt-10 lg:pb-20 lg:pt-14">
        <Link href="/#projects" className="group inline-flex items-center gap-2 py-2 text-sm text-muted hover:text-foreground">
          <ArrowLeft aria-hidden size={15} className="transition-transform group-hover:-translate-x-0.5" />
          Back to projects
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
            ["Role", project.role],
            ["Date", project.date],
            ["Stack", project.stack.join(", ")],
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
              <Metrics items={project.metrics} />
            </div>
          )}

          <Block title="Problem">
            <div className="grid max-w-3xl gap-4 leading-[1.75] text-muted">
              {project.problem.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Figures images={imagesIn("problem")} />
          </Block>

          <Block title="Approach">
            {project.pipeline && (
              <div className="mb-10">
                <Pipeline steps={project.pipeline} />
              </div>
            )}
            <div className="max-w-3xl">
              <BulletList items={project.approach} muted />
            </div>
            <Figures images={imagesIn("approach")} />
          </Block>

          {(results || findings || charts || table || imagesIn("results").length > 0) && (
            <Block title="Results">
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
                    <Chart key={chart.title} chart={chart} />
                  ))}
                </div>
              )}
              {table && (
                <div className="mt-10">
                  <ResultsTable table={table} />
                </div>
              )}
              <Figures images={imagesIn("results")} />
            </Block>
          )}

          {limits && (
            <Block title="Limits and next steps">
              <div className="max-w-3xl">
                <BulletList items={limits} muted />
              </div>
            </Block>
          )}

          {learned && (
            <Block title="What I learned">
              <div className="max-w-3xl">
                <BulletList items={learned} muted />
              </div>
            </Block>
          )}

          {(repo || demoUrl) && (
            <Block title="Links">
              <div className="flex flex-wrap gap-3">
                {repo && (
                  <ButtonLink href={repo} variant="primary" arrow="out">
                    Code on GitHub
                  </ButtonLink>
                )}
                {demoUrl && (
                  <ButtonLink href={demoUrl} arrow="out">
                    Live demo
                  </ButtonLink>
                )}
              </div>
            </Block>
          )}
        </div>
      </div>

      {next !== project && (
        <nav aria-label="More projects" className="border-t border-border">
          <Link href={`/projects/${next.slug}/`} className="container-page group block py-12">
            <span className="eyebrow text-muted">Next project</span>
            <span className="mt-2 block text-2xl font-semibold tracking-[-0.02em] group-hover:underline">{next.title}</span>
          </Link>
        </nav>
      )}
      <RevealObserver />
    </article>
  );
}
