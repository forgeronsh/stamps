// Takes the drawings from the drawing tool's art.json: writes one file per Stamp in src/drawn/ and
// the palette. `bun run import <art.json>`, then `bun run generate`. The first drawings were made
// under French ids: names.json gives their English name, and the English of each family.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { kebab } from "./kebab.ts";
import map from "./names.json" with { type: "json" };

interface Art {
  pal: Record<string, string>;
  icons: {
    id: string;
    name: string;
    note?: string;
    group: string;
    rows: string[];
    first?: boolean;
  }[];
}

const source = process.argv[2];
if (!source) throw new Error("usage: bun run import <art.json>");
const art = JSON.parse(await readFile(source, "utf8")) as Art;
const names: Record<string, string> = map.names;
const families: Record<string, string> = map.families;

const drawn = join(import.meta.dirname, "..", "src", "drawn");
await rm(drawn, { recursive: true, force: true });
await mkdir(drawn, { recursive: true });

// The orange of the drawings is the brand's.
const palette = { ...art.pal, o: "#F54E00" };
await writeFile(join(drawn, "..", "palette.json"), `${JSON.stringify(palette, null, 2)}\n`);

const seen = new Set<string>();
for (const icon of art.icons) {
  const label = names[icon.id] ?? icon.name;
  const name = kebab(label);
  if (seen.has(name)) throw new Error(`two drawings are named ${name}`);
  seen.add(name);
  const stamp = {
    label,
    family: families[icon.group] ?? icon.group,
    note: icon.note ?? "",
    first: icon.first ?? false,
    rows: icon.rows,
  };
  await writeFile(join(drawn, `${name}.json`), `${JSON.stringify(stamp, null, 2)}\n`);
}
console.log(`${seen.size} drawings`);
