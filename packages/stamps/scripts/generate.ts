// Writes src/generated/ from the drawings of src/drawn/. `--check` fails when it is out of date.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { render } from "./render-sources.ts";

const root = join(import.meta.dirname, "..", "src");
const check = process.argv.includes("--check");
let stale = false;
await mkdir(join(root, "generated"), { recursive: true });
for (const [file, content] of Object.entries(await render(root))) {
  const path = join(root, "generated", file);
  if (!check) await writeFile(path, content);
  else if ((await readFile(path, "utf8").catch(() => "")) !== content) {
    console.error(`src/generated/${file} is out of date: bun run generate`);
    stale = true;
  }
}
process.exit(stale ? 1 : 0);
