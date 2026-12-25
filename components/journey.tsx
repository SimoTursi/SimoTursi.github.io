import Image from "next/image";
import { journey, profile } from "@/content";
import { Metrics } from "./metrics";
import { Chip, SectionHeading } from "./ui";

/** The international path: one row per city, joined by a line. */
export function JourneySection() {
  return (
    <section id="international" className="border-t border-border bg-surface py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading {...profile.headings.journey} />
        {journey.metrics && (
          <div className="mt-10">
            <Metrics items={journey.metrics} />
          </div>
        )}
        <ol className="mt-14">
          {journey.stops.map((stop, i) => (
            <li
              key={stop.city + stop.dates}
              data-reveal
              className="group relative grid gap-x-12 gap-y-5 pb-14 pl-8 last:pb-0 sm:pl-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,4fr)]"
            >
              {i < journey.stops.length - 1 && (
                <span aria-hidden className="absolute -bottom-6 left-[5px] top-6 w-px bg-accent-soft/60" />
              )}
              <span
                aria-hidden
                className={`absolute left-0 top-[1.125rem] size-[11px] rounded-full border-2 border-accent sm:top-6 ${stop.next ? "bg-surface" : "bg-accent"}`}
              />
              <div>
                <h3 className="text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">{stop.city}</h3>
                <p className="mt-2 font-mono text-xs leading-5 text-muted">
                  {stop.country} · {stop.dates}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-accent">{stop.role}</p>
              </div>
              {stop.image && (
                <Image
                  src={stop.image.src}
                  alt={stop.image.alt}
                  width={stop.image.width}
                  height={stop.image.height}
                  className="aspect-[3/2] w-full max-w-md rounded-sm border border-border object-cover lg:order-last lg:mt-2"
                />
              )}
              <div className="lg:pt-3">
                <p className="text-xl font-medium leading-snug tracking-[-0.015em]">{stop.lesson}</p>
                <p className="mt-3 max-w-xl leading-[1.7] text-muted">{stop.text}</p>
                {stop.note && (
                  <div className="mt-4">
                    <Chip>{stop.note}</Chip>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
