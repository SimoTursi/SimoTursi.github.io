import Image from "next/image";
import type { Project, SiteImage } from "@/content/types";
import { Chart } from "./chart";

export function ProjectImage({ image }: { image: SiteImage }) {
  return (
    <figure data-reveal>
      <a href={image.src} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="h-auto w-full rounded border border-border transition-colors hover:border-accent-soft"
        />
        <span className="sr-only">(opens full size in a new tab)</span>
      </a>
      {image.caption && <figcaption className="mt-3 font-mono text-xs leading-relaxed text-muted">{image.caption}</figcaption>}
    </figure>
  );
}

/** The project's `cover`, or its first chart or image. Renders nothing if it has neither. */
export function ProjectVisual({ project }: { project: Project }) {
  const { cover, charts, images } = project;
  const chart = cover ? (cover.from === "charts" ? charts?.[cover.index] : undefined) : charts?.[0];
  if (chart) return <Chart chart={chart} />;
  const image = images?.[cover?.from === "images" ? cover.index : 0];
  return image ? <ProjectImage image={image} /> : null;
}
