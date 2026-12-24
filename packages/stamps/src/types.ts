/** One Stamp: rows of a square grid, one character per pixel, "." for none. */
export interface Stamp {
  /** The file name of the drawing and the key of the catalog: "local-runtime". */
  name: string;
  /** As written under the drawing: "Local Runtime". */
  label: string;
  family: string;
  /** Another word that finds it. */
  note: string;
  rows: readonly string[];
}

/** The white cut-out border around a Stamp, as on a sticker. */
export type Border = "none" | "thin" | "wide";
