"use client";

import { useEffect, useRef, useState } from "react";
import type { Star, StarMap } from "@/lib/constellation";

const MAX_LINKS = 4;
/** How many --field-N colours globals.css defines. More groups than this start again from the first. */
const FIELD_COLOURS = 5;

const fieldColour = (index: number) => ({ "--field": `var(--field-${(index % FIELD_COLOURS) + 1})` }) as React.CSSProperties;

type LinesProps = { map: StarMap; stars: Star[]; groups: string[]; field?: string; className: string };

function Lines({ map, stars, groups, field, className }: LinesProps) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-0 size-full ${className}`}>
      {map.links.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={map.points[a].x}
          y1={map.points[a].y}
          x2={map.points[b].x}
          y2={map.points[b].y}
          vectorEffect="non-scaling-stroke"
          className="star-line"
          // A line between two fields keeps the neutral colour.
          style={stars[a].group === stars[b].group ? fieldColour(groups.indexOf(stars[a].group)) : undefined}
          data-field={field !== undefined && stars[a].group === field && stars[b].group === field}
        />
      ))}
    </svg>
  );
}

/**
 * Skills as a star map. The pointer becomes one more star: lines follow it to the closest skills,
 * and a label names the field of the nearest one. On touch screens a tap does the same.
 */
export function Constellation({ stars, wide, compact }: { stars: Star[]; wide: StarMap; compact: StarMap }) {
  /** Closest skills, nearest first. Empty when the pointer is away. */
  const [near, setNear] = useState<number[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<SVGSVGElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const motion = useRef({ x: 0, y: 0, toX: 0, toY: 0, on: false, frame: 0, time: 0 });

  const groups = [...new Set(stars.map((star) => star.group))];
  const field = near.length ? stars[near[0]].group : undefined;

  useEffect(() => {
    const state = motion.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);

  /** Moves the pointer star towards the pointer and redraws its lines, without re-rendering React. */
  function draw(now: number) {
    const m = motion.current;
    m.frame = 0;
    if (!m.on || !stage.current || !cursor.current || !label.current) return;
    // Based on elapsed time, so the speed is the same on slow and fast screens.
    const step = 1 - Math.exp(-(m.time ? now - m.time : 16) / 65);
    m.time = now;
    m.x += (m.toX - m.x) * step;
    m.y += (m.toY - m.y) * step;
    const settled = Math.hypot(m.toX - m.x, m.toY - m.y) < 0.3;
    if (settled) [m.x, m.y] = [m.toX, m.toY];

    const { clientWidth: width, clientHeight: height } = stage.current;
    const map = window.matchMedia("(width >= 64rem)").matches ? wide : compact;
    const reach = Math.min(250, width * 0.45);
    const closest = map.points
      .map((p, i) => {
        const x = (p.x / 100) * width;
        const y = (p.y / 100) * height;
        return { i, x, y, d: Math.hypot(x - m.x, y - m.y) };
      })
      .sort((a, b) => a.d - b.d)
      .filter((p, rank) => rank === 0 || (rank < MAX_LINKS && p.d < reach));

    cursor.current.querySelectorAll("line").forEach((line, rank) => {
      const p = closest[rank];
      line.style.opacity = p ? String(Math.max(0.2, 1 - p.d / reach)) : "0";
      if (!p) return;
      line.setAttribute("x1", String(m.x));
      line.setAttribute("y1", String(m.y));
      line.setAttribute("x2", String(p.x));
      line.setAttribute("y2", String(p.y));
    });
    const dot = cursor.current.querySelector("circle");
    dot?.setAttribute("cx", String(m.x));
    dot?.setAttribute("cy", String(m.y));

    label.current.textContent = stars[closest[0].i].group;
    const half = label.current.offsetWidth / 2;
    const labelX = Math.min(Math.max(m.x, half), width - half);
    label.current.style.transform = `translate(${labelX - half}px, ${m.y - 48}px)`;

    const next = closest.map((p) => p.i);
    setNear((old) => (old.join() === next.join() ? old : next));
    if (settled) m.time = 0;
    else m.frame = requestAnimationFrame(draw);
  }

  function follow(event: React.PointerEvent<HTMLDivElement>) {
    const m = motion.current;
    const box = event.currentTarget.getBoundingClientRect();
    m.toX = event.clientX - box.left;
    m.toY = event.clientY - box.top;
    if (!m.on || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      [m.x, m.y, m.time] = [m.toX, m.toY, 0];
    }
    m.on = true;
    m.frame ||= requestAnimationFrame(draw);
  }

  function leave() {
    motion.current.on = false;
    setNear([]);
  }

  return (
    <>
      <ul aria-hidden data-reveal className="mb-4 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-medium lg:mb-6">
        {groups.map((group, i) => (
          <li key={group} style={fieldColour(i)} className="flex items-center gap-2.5">
            <span className="star-key" />
            {group}
          </li>
        ))}
      </ul>
      <div
        ref={stage}
        data-reveal
        data-live={near.length > 0}
        className="star-map relative"
        style={{ "--rows": compact.rows, "--rows-wide": wide.rows } as React.CSSProperties}
        onPointerDown={follow}
        onPointerMove={(event) => event.pointerType !== "touch" && follow(event)}
        onPointerLeave={(event) => event.pointerType !== "touch" && leave()}
      >
        <Lines map={compact} stars={stars} groups={groups} field={field} className="lg:hidden" />
        <Lines map={wide} stars={stars} groups={groups} field={field} className="hidden lg:block" />
        <svg ref={cursor} aria-hidden className="star-cursor">
          {Array.from({ length: MAX_LINKS }, (_, i) => (
            <line key={i} />
          ))}
          <circle r="3.5" />
        </svg>
        <ul>
          {groups.map((group, g) => (
            <li key={group} style={fieldColour(g)}>
              <h3 className="sr-only">{group}</h3>
              <ul>
                {stars.map((star, i) =>
                  star.group === group ? (
                    <li
                      key={star.name}
                      data-near={near.includes(i)}
                      data-field={field === group}
                      className="star"
                      style={
                        {
                          "--x": `${compact.points[i].x}%`,
                          "--y": `${compact.points[i].y}%`,
                          "--x-wide": `${wide.points[i].x}%`,
                          "--y-wide": `${wide.points[i].y}%`,
                          "--twinkle": `${(i * 1.7) % 6}s`,
                        } as React.CSSProperties
                      }
                    >
                      <span aria-hidden className="star-dot" />
                      {star.name}
                    </li>
                  ) : null,
                )}
              </ul>
            </li>
          ))}
        </ul>
        <p ref={label} aria-hidden className="star-field" />
      </div>
    </>
  );
}
