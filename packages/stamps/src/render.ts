import { PALETTE } from "./generated/palette.ts";
import type { Border, Stamp } from "./types.ts";

const EDGE: Record<Border, number> = { none: 0, thin: 1, wide: 2 };

/** The silhouette grown by `edge` pixels, its holes closed. The grid grows by `edge` on each side. */
export function borderRows(rows: readonly string[], edge: number): string[] {
  const n = rows.length + edge * 2;
  const on = new Set<number>();
  rows.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (c === ".") return;
      for (let i = -edge; i <= edge; i++)
        for (let j = -edge; j <= edge; j++)
          if (edge === 1 || Math.abs(i) + Math.abs(j) < edge * 2)
            on.add((y + edge + j) * n + x + edge + i);
    });
  });
  // What the outside of the grid reaches without crossing the silhouette stays empty.
  const free = Array.from({ length: n * n }, (_, q) => q).filter(
    (q) => !on.has(q) && (q < n || q >= n * n - n || q % n === 0 || q % n === n - 1),
  );
  const out = new Set(free);
  while (free.length > 0) {
    const q = free.pop() ?? 0;
    const x = q % n;
    for (const t of [x > 0 ? q - 1 : -1, x < n - 1 ? q + 1 : -1, q - n, q + n])
      if (t >= 0 && t < n * n && !on.has(t) && !out.has(t)) {
        out.add(t);
        free.push(t);
      }
  }
  return Array.from({ length: n }, (_, y) =>
    Array.from({ length: n }, (_, x) => (out.has(y * n + x) ? "." : "#")).join(""),
  );
}

/** One path per character, whole pixels only. */
function runs(rows: readonly string[], offset: number): [char: string, d: string][] {
  const paths: Record<string, string> = {};
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length;) {
      const c = row.charAt(x);
      let n = 1;
      while (row.charAt(x + n) === c) n++;
      if (c !== ".") paths[c] = `${paths[c] ?? ""}M${x + offset} ${y + offset}h${n}v1h-${n}z`;
      x += n;
    }
  });
  return Object.entries(paths);
}

/** What a renderer draws: the side of the view box and the filled paths, border first. */
export function shapes(stamp: Stamp, border: Border = "none") {
  const edge = EDGE[border];
  const side = stamp.rows.length + edge * 2;
  const paths: { fill: string; d: string }[] = [];
  if (edge > 0)
    for (const [, d] of runs(borderRows(stamp.rows, edge), 0)) paths.push({ fill: "#fff", d });
  for (const [c, d] of runs(stamp.rows, edge))
    paths.push({ fill: PALETTE[c] ?? "currentColor", d });
  return { side, grid: stamp.rows.length, paths };
}

export interface SvgOptions {
  /** Side of the drawing in px. A border comes in addition, so a pixel keeps its size. */
  size?: number;
  border?: Border;
}

export function toSvg(stamp: Stamp, { size = 96, border = "none" }: SvgOptions = {}): string {
  const { side, grid, paths } = shapes(stamp, border);
  const px = (size * side) / grid;
  const body = paths.map((p) => `<path fill="${p.fill}" d="${p.d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${side} ${side}" shape-rendering="crispEdges">${body}</svg>`;
}
