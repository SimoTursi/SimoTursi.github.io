"use client";

import { useEffect, useRef } from "react";

type Point = [number, number, number];

/** The 12 corners of an icosahedron, and the 30 edges between neighbours. */
const GOLDEN = (1 + Math.sqrt(5)) / 2;
const NODES: Point[] = [-1, 1].flatMap((a) =>
  [-GOLDEN, GOLDEN].flatMap((b): Point[] => [
    [0, a, b],
    [a, b, 0],
    [b, 0, a],
  ]),
);
const EDGES = NODES.flatMap((p, i) =>
  NODES.flatMap((q, j) => (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 2.1 ? [[i, j]] : [])),
);

/** Seconds per turn. */
const TURN = 16;

const round = (n: number) => n.toFixed(2);

/** The network seen after `time` seconds. Parts at the back are smaller and lighter. */
function frame(time: number) {
  const turn = (time / TURN) * 2 * Math.PI + 0.5;
  const tilt = 0.45 + Math.sin(turn / 2) * 0.35;
  const points = NODES.map(([x, y, z]) => {
    const depth = z * Math.cos(turn) - x * Math.sin(turn);
    return {
      x: round(16 + (x * Math.cos(turn) + z * Math.sin(turn)) * 7),
      y: round(16 + (y * Math.cos(tilt) - depth * Math.sin(tilt)) * 7),
      // From 0 at the back to 1 at the front.
      near: Math.min(1, Math.max(0, ((y * Math.sin(tilt) + depth * Math.cos(tilt)) / 1.9 + 1) / 2)),
    };
  });
  return {
    lines: EDGES.map(([i, j]) => {
      const [a, b] = [points[i], points[j]];
      return { x1: a.x, y1: a.y, x2: b.x, y2: b.y, opacity: round(0.08 + 0.72 * ((a.near + b.near) / 2) ** 2) };
    }),
    dots: points.map(({ x, y, near }) => ({ cx: x, cy: y, r: round(1 + 1.3 * near), opacity: round(0.2 + 0.8 * near) })),
  };
}

const START = frame(0);

/**
 * A small network that always turns slowly. It stays still only when animations are off.
 */
export function Logo({ className }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = svg.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lines = element.querySelectorAll("line");
    const dots = element.querySelectorAll("circle");
    let [time, last, request] = [0, 0, 0];

    const draw = (now: number) => {
      // The limit avoids a jump when the tab comes back to the front.
      time += last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const next = frame(time);
      const apply = (node: Element, values: object) =>
        Object.entries(values).forEach(([name, value]) => node.setAttribute(name, value));
      next.lines.forEach((values, i) => apply(lines[i], values));
      next.dots.forEach((values, i) => apply(dots[i], values));
      request = requestAnimationFrame(draw);
    };

    request = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(request);
  }, []);

  return (
    <svg ref={svg} aria-hidden viewBox="0 0 32 32" className={className}>
      <g className="stroke-accent" strokeWidth="1">
        {START.lines.map((line, i) => (
          <line key={i} {...line} />
        ))}
      </g>
      <g className="fill-accent">
        {START.dots.map((dot, i) => (
          <circle key={i} {...dot} />
        ))}
      </g>
    </svg>
  );
}
