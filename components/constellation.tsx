"use client";

import { useState } from "react";
import type { Star, StarMap } from "@/lib/constellation";

function Lines({ map, active, className }: { map: StarMap; active: number | null; className: string }) {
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
          data-active={active === a || active === b}
        />
      ))}
    </svg>
  );
}

/** Skills as a star map. Pointing at (or tapping) one lights up its links and shows its group. */
export function Constellation({ stars, wide, compact }: { stars: Star[]; wide: StarMap; compact: StarMap }) {
  const [active, setActive] = useState<number | null>(null);
  const groups = [...new Set(stars.map((star) => star.group))];

  return (
    <div
      data-reveal
      className="star-map relative"
      style={{ "--rows": compact.rows, "--rows-wide": wide.rows } as React.CSSProperties}
      onPointerOver={(event) => {
        const star = (event.target as Element).closest<HTMLElement>("[data-star]");
        setActive(star ? Number(star.dataset.star) : null);
      }}
      onPointerLeave={(event) => event.pointerType === "mouse" && setActive(null)}
    >
      <Lines map={compact} active={active} className="lg:hidden" />
      <Lines map={wide} active={active} className="hidden lg:block" />
      <ul>
        {groups.map((group) => (
          <li key={group}>
            <h3 className="sr-only">{group}</h3>
            <ul>
              {stars.map((star, i) =>
                star.group === group ? (
                  <li
                    key={star.name}
                    data-star={i}
                    data-active={active === i}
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
                    <span aria-hidden className="star-group">
                      {group}
                    </span>
                    <span aria-hidden className="star-dot" />
                    {star.name}
                  </li>
                ) : null,
              )}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
