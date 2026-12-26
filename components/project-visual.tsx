import Image from "next/image";
import type { Project, ProjectImage as ProjectImageData } from "@/content/types";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { Chart } from "./chart";

export function ProjectImage({ locale, image }: { locale: Locale; image: ProjectImageData }) {
  return (
    <figure data-reveal>
      <a href={image.src} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
        <picture>
          {image.still && <source media="(prefers-reduced-motion: reduce)" srcSet={image.still} />}
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="h-auto w-full rounded border border-border transition-colors hover:border-accent-soft"
          />
        </picture>
        <span className="sr-only">{ui[locale].fullSize}</span>
      </a>
      {image.caption && <figcaption className="mt-3 font-mono text-xs leading-relaxed text-muted">{image.caption}</figcaption>}
    </figure>
  );
}

/** The project's `cover`, or its first chart or image. Renders nothing if it has neither. */
export function ProjectVisual({ locale, project }: { locale: Locale; project: Project }) {
  const { cover, charts, images } = project;
  const chart = cover ? (cover.from === "charts" ? charts?.[cover.index] : undefined) : charts?.[0];
  if (chart) return <Chart locale={locale} chart={chart} />;
  const image = images?.[cover?.from === "images" ? cover.index : 0];
  return image ? <ProjectImage locale={locale} image={image} /> : null;
}
