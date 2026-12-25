"use client";

import { useEffect, useRef } from "react";

const DURATION = 900;

/** Animates every number inside a string. The final value is what the server renders. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / DURATION, 1);
        const eased = 1 - (1 - progress) ** 3;
        element.textContent =
          progress === 1
            ? value
            : value.replace(/\d[\d,]*(\.\d+)?/g, (match, decimals?: string) =>
                (Number(match.replaceAll(",", "")) * eased).toLocaleString("en-GB", {
                  minimumFractionDigits: decimals ? decimals.length - 1 : 0,
                  maximumFractionDigits: decimals ? decimals.length - 1 : 0,
                }),
              );
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      run();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = value;
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
    </>
  );
}
