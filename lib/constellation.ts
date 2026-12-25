import type { SkillGroup } from "@/content/types";

export type Star = { name: string; group: string };
/** Positions are percentages of the stage, links are pairs of star indexes. */
export type StarMap = { points: { x: number; y: number }[]; links: [number, number][]; rows: number };

/** Stable number between 0 and 1 from a string, so the map is identical at every build. */
function noise(seed: string) {
  let h = 2166136261;
  for (const char of seed) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return ((h ^ (h >>> 13)) >>> 0) / 2 ** 32;
}

export const toStars = (groups: SkillGroup[]): Star[] =>
  groups.flatMap((group) => group.items.map((name) => ({ name, group: group.title })));

type Shape = { columns: number; cellWidth: number; cellHeight: number; jitterX: number; jitterY: number; fill: "columns" | "rows" };

/**
 * Places any number of skills without overlaps: one per grid cell, odd columns shifted by half a row,
 * plus a small offset. Groups stay together, so lines join skills of the same family,
 * with a single line from each group to the next.
 */
export function buildStarMap(stars: Star[], shape: Shape): StarMap {
  const { columns, cellWidth, cellHeight, jitterX, jitterY, fill } = shape;
  const n = stars.length;
  const rows = Math.ceil(n / columns);
  const cells: [number, number][] = [];
  if (fill === "rows") {
    for (let i = 0; i < n; i++) cells.push([i % columns, Math.floor(i / columns)]);
  } else {
    for (let c = 0; c < columns; c++) {
      const count = Math.round(((c + 1) * n) / columns) - Math.round((c * n) / columns);
      for (let r = 0; r < count; r++) cells.push([c, r]);
    }
  }
  const px = cells.map(([c, r], i) => ({
    x: (c + 0.5 + (noise(`${stars[i].name}x`) * 2 - 1) * jitterX) * cellWidth,
    y: (r + (c % 2 ? 0.75 : 0.25) + (noise(`${stars[i].name}y`) * 2 - 1) * jitterY) * cellHeight,
  }));

  const distance = (a: number, b: number) => Math.hypot(px[a].x - px[b].x, px[a].y - px[b].y);
  const closest = (from: number[], to: number[]) =>
    from
      .flatMap((a) => to.map((b): [number, number] => [a, b]))
      .reduce((best, pair) => (distance(...pair) < distance(...best) ? pair : best));

  const links: [number, number][] = [];
  let previous: number[] = [];
  for (const group of new Set(stars.map((s) => s.group))) {
    const members = stars.flatMap((s, i) => (s.group === group ? [i] : []));
    const joined = [members[0]];
    let rest = members.slice(1);
    while (rest.length) {
      const link = closest(joined, rest);
      links.push(link);
      joined.push(link[1]);
      rest = rest.filter((i) => i !== link[1]);
    }
    if (previous.length) links.push(closest(previous, members));
    previous = members;
  }

  const round = (value: number) => Math.round(value * 100) / 100;
  return {
    points: px.map((p) => ({
      x: round((p.x / (columns * cellWidth)) * 100),
      y: round((p.y / (rows * cellHeight)) * 100),
    })),
    links,
    rows,
  };
}
