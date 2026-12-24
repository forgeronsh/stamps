import type { Border, Stamp as StampData } from "@forgeron/stamps";
import { getStamp, STAMPS } from "@forgeron/stamps/catalog";
import { Stamp as Drawing, type StampProps } from "@forgeron/stamps/react";
import type { CSSProperties } from "react";

export const by = (name: string): StampData => getStamp(name) ?? STAMPS[0]!;

/** A Stamp as the site shows it: its shadow comes with its border. */
export function Stamp({ border = "none", ...props }: StampProps) {
  return <Drawing className={border === "none" ? "st" : "st st-edge"} border={border} {...props} />;
}

/** A Stamp stuck on the page: its own angle and size, set by eye. */
export function Stuck({
  id,
  size,
  tilt,
  style,
  border = "wide",
}: {
  id: string;
  size: number;
  tilt: number;
  style?: CSSProperties;
  border?: Border;
}) {
  const stamp = by(id);
  return (
    <a
      className="stuck"
      href={`/explore#${stamp.name}`}
      title={stamp.label}
      style={{ ...style, ["--tilt" as string]: `${tilt}deg` }}
    >
      <Stamp stamp={stamp} size={size} border={border} title={stamp.label} />
    </a>
  );
}
