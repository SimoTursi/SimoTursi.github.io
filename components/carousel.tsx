"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

const SWIPE = 50;

type CarouselProps = { locale: Locale; titles: string[]; children: React.ReactNode };

export function Carousel({ locale, titles, children }: CarouselProps) {
  const t = ui[locale];
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = titles.length;

  const move = useCallback(
    (step: number) => {
      setDirection(step);
      setIndex((current) => (current + step + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const element = root.current;
    if (!element || count < 2) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const { top, bottom } = element.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      if (top > middle || bottom < middle) return;
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    };

    // Sideways trackpad scroll. Vertical scroll is never intercepted.
    let last = 0;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      if (Math.abs(event.deltaX) < 20 || event.timeStamp - last < 700) return;
      last = event.timeStamp;
      move(event.deltaX > 0 ? 1 : -1);
    };

    window.addEventListener("keydown", onKey);
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKey);
      element.removeEventListener("wheel", onWheel);
    };
  }, [count, move]);

  const button =
    "grid size-11 place-items-center rounded border border-border bg-surface transition-colors hover:border-accent hover:text-accent";

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label={t.projects}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        if (!touch.current || count < 2) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
      }}
    >
      {count > 1 && (
        <div className="carousel-ui mb-5 items-center justify-between gap-4">
          <p aria-live="polite" className="font-mono text-xs leading-relaxed text-muted">
            {t.projectCount(index + 1, count, titles[index])}
          </p>
          <div className="flex shrink-0 items-center gap-3">
            <button type="button" aria-label={t.previousProject} className={button} onClick={() => move(-1)}>
              <ChevronLeft aria-hidden size={18} />
            </button>
            <span aria-hidden className="w-8 text-center font-mono text-xs tabular-nums">
              {index + 1}/{count}
            </span>
            <button type="button" aria-label={t.nextProject} className={button} onClick={() => move(1)}>
              <ChevronRight aria-hidden size={18} />
            </button>
          </div>
        </div>
      )}
      <ul className="slides overflow-x-clip" style={{ "--dir": direction } as React.CSSProperties}>
        {Children.map(children, (child, i) => (
          <li key={i} data-active={i === index} className="min-w-0">
            {child}
          </li>
        ))}
      </ul>
    </div>
  );
}
