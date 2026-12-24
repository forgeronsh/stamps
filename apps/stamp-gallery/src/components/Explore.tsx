import { toSvg, type Border, type Stamp as StampData } from "@forgeron/stamps";
import { FAMILIES, STAMPS } from "@forgeron/stamps/catalog";
import { ActionMenu, Button, EmptyState, Input, Segmented } from "@forgeron/ui";
import { useEffect, useState } from "react";
import { download, exportName, png } from "../lib/export";
import { search } from "../lib/search";
import { by, Stamp } from "./stamp";

const BORDERS = [
  { value: "none", label: "None" },
  { value: "thin", label: "Thin" },
  { value: "wide", label: "Wide" },
];

const fromHash = () => location.hash.slice(1);

export default function Explore() {
  const [family, setFamily] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [at, setAt] = useState(fromHash);
  const [sheet, setSheet] = useState(() => fromHash() !== "");
  const [border, setBorder] = useState<Border>("wide");
  const [done, setDone] = useState("");

  useEffect(() => {
    const on = () => {
      setAt(fromHash());
      setSheet(true);
    };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);

  const open = by(at || "anvil");
  const found = search(STAMPS, text, family);
  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(key);
    } catch {
      setDone("refused");
    }
    setTimeout(() => setDone(""), 1400);
  };
  const act = (id: string) => {
    const name = exportName(open);
    if (id === "name") void copy("menu", open.name);
    if (id === "react") void copy("menu", `<Stamp stamp={${name}} size={96} />`);
    if (id === "import") void copy("menu", `import { ${name} } from "@forgeron/stamps";`);
    if (id === "svg")
      download(
        new Blob([toSvg(open, { size: 96, border })], { type: "image/svg+xml" }),
        `${open.name}.svg`,
      );
    if (id === "png")
      void png(toSvg(open, { size: 384, border })).then((blob) =>
        download(blob, `${open.name}.png`),
      );
  };
  const count = (f: string) => STAMPS.filter((s: StampData) => s.family === f).length;

  return (
    <main className="ex">
      <nav className="ex-cats" aria-label="Families">
        <button type="button" aria-pressed={!family} onClick={() => setFamily(null)}>
          All <span>{STAMPS.length}</span>
        </button>
        {FAMILIES.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={family === f}
            onClick={() => setFamily(family === f ? null : f)}
          >
            {f} <span>{count(f)}</span>
          </button>
        ))}
      </nav>
      <section className="ex-main" aria-label="Stamps">
        <div className="ex-bar">
          <Input
            className="ex-search"
            aria-label="Search stamps"
            placeholder={`Search ${STAMPS.length} stamps`}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        {found.length === 0 ? (
          <EmptyState
            title="No stamp matches"
            description="Try another word, or clear the filters."
            action={
              <Button
                size="sm"
                onClick={() => {
                  setText("");
                  setFamily(null);
                }}
              >
                Clear filters
              </Button>
            }
          />
        ) : (
          FAMILIES.filter((f) => found.some((s) => s.family === f)).map((f) => (
            <div key={f} className="ex-group">
              <h2 className="ex-h">{f}</h2>
              <ul className="ex-tiles">
                {found
                  .filter((s) => s.family === f)
                  .map((s) => (
                    <li key={s.name}>
                      <a
                        className="ex-tile"
                        href={`#${s.name}`}
                        aria-current={s.name === open.name ? "true" : undefined}
                        onClick={() => setSheet(true)}
                      >
                        <Stamp stamp={s} size={48} />
                        <span>{s.label}</span>
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))
        )}
      </section>
      <aside className="ex-side" aria-label="Stamp" data-sheet={sheet ? "" : undefined}>
        <Button className="ex-close" size="sm" variant="ghost" onClick={() => setSheet(false)}>
          Close
        </Button>
        <div className="ex-big">
          <Stamp stamp={open} size={192} border={border} title={open.label} />
        </div>
        <div>
          <h2 className="ex-name">{open.label}</h2>
          <p className="ex-desc">{open.family}</p>
        </div>
        <div className="ex-split">
          <Button variant="primary" onClick={() => void copy("svg", toSvg(open, { border }))}>
            {done === "svg" ? "Copied" : done === "refused" ? "Clipboard refused" : "Copy SVG"}
          </Button>
          <ActionMenu
            label="Other ways to take the stamp"
            align="end"
            onSelect={act}
            trigger={
              <Button variant="primary" aria-label="Other ways to take the stamp">
                {done === "menu" ? "✓" : "⌄"}
              </Button>
            }
            items={[
              { id: "name", label: "Copy name" },
              { id: "react", label: "Copy React" },
              { id: "import", label: "Copy import" },
              { separator: true },
              { id: "svg", label: "Download SVG" },
              { id: "png", label: "Download PNG" },
            ]}
          />
        </div>
        <div className="ex-opt">
          <span>Sticker border</span>
          <Segmented
            label="Sticker border"
            size="sm"
            value={border}
            onChange={(v) => setBorder(v as Border)}
            options={BORDERS}
          />
        </div>
        <div className="ex-views">
          {[48, 72, 96].map((s) => (
            <figure key={s}>
              <Stamp stamp={open} size={s} border={border} />
              <figcaption>{s} px</figcaption>
            </figure>
          ))}
        </div>
        <dl className="ex-facts">
          <div>
            <dt>Grid</dt>
            <dd>24 × 24</dd>
          </div>
          <div>
            <dt>Import</dt>
            <dd>{exportName(open)}</dd>
          </div>
        </dl>
      </aside>
    </main>
  );
}
