import type { SVGProps } from "react";
import { shapes } from "./render.ts";
import type { Border, Stamp as StampData } from "./types.ts";

export interface StampProps extends Omit<SVGProps<SVGSVGElement>, "width" | "height"> {
  stamp: StampData;
  /** Side of the drawing in px: 48 or more, a multiple of 24 stays crisp. */
  size?: number;
  border?: Border;
  /** Names the drawing; without it the Stamp is decoration and hidden from assistive tech. */
  title?: string;
}

export function Stamp({ stamp, size = 96, border = "none", title, ...rest }: StampProps) {
  const { side, grid, paths } = shapes(stamp, border);
  const px = (size * side) / grid;
  return (
    <svg
      viewBox={`0 0 ${side} ${side}`}
      width={px}
      height={px}
      shapeRendering="crispEdges"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...rest}
    >
      {paths.map((p) => (
        <path key={p.fill + p.d} fill={p.fill} d={p.d} />
      ))}
    </svg>
  );
}
