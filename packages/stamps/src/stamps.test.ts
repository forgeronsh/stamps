import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { drawings, render } from "../scripts/render-sources.ts";
import { STAMPS, getStamp } from "./catalog.ts";
import { PALETTE, VaultStamp, borderRows, toSvg } from "./index.ts";
import { readFile } from "node:fs/promises";

const src = import.meta.dirname;

describe("the drawings", () => {
  it("are 24 by 24, in the colours of the palette", () => {
    const wrong = STAMPS.filter(
      (s) =>
        s.rows.length !== 24 ||
        s.rows.some((r) => r.length !== 24 || [...r].some((c) => c !== "." && !PALETTE[c])),
    ).map((s) => s.name);
    expect(wrong).toEqual([]);
  });

  it("are all different", () => {
    expect(new Set(STAMPS.map((s) => s.rows.join(""))).size).toBe(STAMPS.length);
  });

  it("are all in the catalog and in src/generated/", async () => {
    expect(STAMPS.map((s) => s.name)).toEqual((await drawings(src)).map((s) => s.name));
    for (const [file, content] of Object.entries(await render(src))) {
      expect([file, await readFile(join(src, "generated", file), "utf8")]).toEqual([file, content]);
    }
  });
});

describe("rendering", () => {
  it("finds a Stamp by its name", () => {
    expect(getStamp("vault")).toBe(VaultStamp);
  });

  it("keeps the size of a pixel when a border is added", () => {
    expect(toSvg(VaultStamp, { size: 96 })).toContain('width="96"');
    expect(toSvg(VaultStamp, { size: 96, border: "wide" })).toContain('width="112"');
  });

  it("closes the holes of the silhouette", () => {
    expect(borderRows(["###", "#.#", "###"], 1)[2]?.charAt(2)).toBe("#");
  });
});
