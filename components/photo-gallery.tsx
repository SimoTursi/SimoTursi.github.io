"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { SiteImage } from "@/content/types";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

const SECONDS = 6;

/** Photos that fade into each other. Stops on hover, on keyboard focus, with the button, and when animations are off. */
export function PhotoGallery({ locale, images }: { locale: Locale; images: SiteImage[] }) {
  const t = ui[locale];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const count = images.length;

  useEffect(() => {
    if (count < 2 || !playing || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((index + 1) % count), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [index, playing, held, count]);

  return (
    <div
      role="group"
      aria-label={t.photos}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <ul className="grid">
        {images.map((image, i) => (
          <li
            key={image.src}
            aria-hidden={i !== index}
            className={`col-start-1 row-start-1 transition-opacity duration-700 motion-reduce:transition-none ${i === index ? "" : "pointer-events-none opacity-0"}`}
          >
            <figure>
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="aspect-square w-full rounded border border-border object-cover shadow-[0_12px_40px_-16px_rgb(17_24_32/0.25)]"
              />
              {image.caption && <figcaption className="mt-3 font-mono text-xs leading-relaxed text-muted">{image.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      {count > 1 && (
        <div className="mt-1 flex items-center justify-between">
          <div className="-ml-2 flex">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                aria-label={t.showPhoto(i + 1, count)}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className="group grid h-8 w-10 place-items-center"
              >
                <span className={`h-0.5 w-6 transition-colors ${i === index ? "bg-accent" : "bg-border group-hover:bg-accent-soft"}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={playing ? t.pausePhotos : t.playPhotos}
            onClick={() => setPlaying(!playing)}
            className="-mr-2 grid size-8 place-items-center text-muted hover:text-accent motion-reduce:hidden"
          >
            {playing ? <Pause aria-hidden size={14} /> : <Play aria-hidden size={14} />}
          </button>
        </div>
      )}
    </div>
  );
}
