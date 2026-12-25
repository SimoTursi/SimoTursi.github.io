"use client";

import { useEffect, useRef } from "react";
import { formatNumber, type Locale } from "@/lib/i18n";

const DURATION = 900;

/** Numbers as written in each language: 1,234.5 in English, 1.234,5 in Italian. */
const numbers = { en: /\d[\d,]*(\.\d+)?/g, it: /\d[\d.]*(,\d+)?/g };
const parse = (text: string, locale: Locale) =>
  Number(locale === "it" ? text.replaceAll(".", "").replace(",", ".") : text.replaceAll(",", ""));

/** Animates every number inside a string. The final value is what the server renders. */
export function CountUp({ locale, value }: { locale: Locale; value: string }) {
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
            : value.replace(numbers[locale], (match, decimals?: string) =>
                formatNumber(parse(match, locale) * eased, locale, decimals ? decimals.length - 1 : 0),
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
  }, [locale, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
    </>
  );
}
