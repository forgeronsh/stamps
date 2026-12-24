// Every Stamp at once, for galleries and scripts: an app imports the ones it uses from the package.
import * as all from "./generated/stamps.ts";
import { FAMILIES, ORDER } from "./generated/order.ts";
import type { Stamp } from "./types.ts";

const BY_NAME = new Map(Object.values(all).map((s) => [s.name, s]));

/** In the order of the families, the Stamps needed first leading each one. */
export const STAMPS: readonly Stamp[] = ORDER.flatMap((name) => BY_NAME.get(name) ?? []);
export { FAMILIES };

export const getStamp = (name: string): Stamp | undefined => BY_NAME.get(name);
