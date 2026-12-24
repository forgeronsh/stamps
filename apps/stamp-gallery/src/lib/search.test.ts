import { STAMPS } from "@forgeron/stamps/catalog";
import * as all from "@forgeron/stamps";
import { describe, expect, it } from "vitest";
import { exportName } from "./export.ts";
import { search } from "./search.ts";

describe("search", () => {
  it("finds a Stamp by the words of its name, its family or its note", () => {
    expect(search(STAMPS, "vault", null).map((s) => s.name)).toContain("vault");
    expect(search(STAMPS, "", "Trust").every((s) => s.family === "Trust")).toBe(true);
    expect(search(STAMPS, "no such drawing", null)).toEqual([]);
  });

  it("names every Stamp as the package exports it", () => {
    const exported = all as Record<string, unknown>;
    expect(STAMPS.filter((s) => exported[exportName(s)] !== s).map((s) => s.name)).toEqual([]);
  });
});
