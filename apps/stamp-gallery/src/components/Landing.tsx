import { useEffect, useState } from "react";
import { BellIcon, FireIcon, PlusIcon, Search01Icon, TrashIcon } from "@forgeron/icons";
import { Icon } from "@forgeron/icons/react";
import { Button, Card, CommandLine, EmptyState } from "@forgeron/ui";
import { PALETTE } from "@forgeron/stamps";
import { FAMILIES, STAMPS } from "@forgeron/stamps/catalog";
import { Stamp, Stuck, by } from "./stamp";

/* [stamp, size, tilt, left %, top px] : each one posed by eye */
const HERO_L: [string, number, number, number, number][] = [
  ["anvil", 96, -5, 4, 56],
  ["database", 72, 7, 14, 232],
  ["email", 80, -9, 2, 372],
  ["forgeron-cloud", 88, 4, 19, 30],
  ["tasks", 72, -4, 22, 400],
];
const HERO_R: [string, number, number, number, number][] = [
  ["seal", 88, 8, 73, 40],
  ["flame", 96, -5, 87, 90],
  ["vault", 72, 4, 79, 236],
  ["welcome", 80, -8, 89, 352],
  ["crm", 72, 5, 72, 404],
];

function Hero() {
  return (
    <section className="hero">
      {[...HERO_L, ...HERO_R].map(([id, size, tilt, x, y]) => (
        <Stuck key={id} id={id} size={size} tilt={tilt} style={{ left: `${x}%`, top: y }} />
      ))}
      <div className="hero-words">
        <h1>A stamp for every thing you build.</h1>
        <p className="lead">
          {STAMPS.length} colour pixel drawings for apps, services, trades and moments. Free for any
          use.
        </p>
        <CommandLine>bun add @forgeron/stamps</CommandLine>
        <div className="row">
          <Button variant="primary" href="/explore">
            Explore the stamps
          </Button>
          <Button href="#drawing">See how they are drawn</Button>
        </div>
      </div>
    </section>
  );
}

const APPS = ["tasks", "knowledge", "crm", "helpdesk", "people", "requests"];

function TwoSets() {
  return (
    <section className="sec" id="sets">
      <h2 className="h">Icons act. Stamps name.</h2>
      <div className="two">
        <Card className="box">
          <div className="box-stage">
            <div className="bar">
              <Button size="sm">
                <Icon icon={PlusIcon} size={12} />
                New
              </Button>
              <Button size="sm">
                <Icon icon={Search01Icon} size={12} />
                Search
              </Button>
              <Button size="sm">
                <Icon icon={BellIcon} size={12} />
                Follow
              </Button>
              <Button size="sm">
                <Icon icon={TrashIcon} size={12} />
                Delete
              </Button>
            </div>
          </div>
          <div className="box-foot">
            <b>
              <Icon icon={FireIcon} size={12} /> Icons
            </b>
            <span>Say what to do. Small, one tone, in buttons and menus.</span>
            <a href="https://icons.forgeron.sh">icons.forgeron.sh ↗</a>
          </div>
        </Card>
        <Card className="box">
          <div className="box-stage">
            <div className="apps">
              {APPS.map((id) => (
                <a key={id} href={`/explore#${id}`}>
                  <Stamp stamp={by(id)} size={48} />
                  <span>{by(id).label}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="box-foot">
            <b>
              <Stamp stamp={by("flame")} size={24} /> Stamps
            </b>
            <span>Say what a thing is. 48 px or more, its name beside it.</span>
          </div>
        </Card>
      </div>
    </section>
  );
}

const SHOW = [
  "hearth",
  "database",
  "seal",
  "forgeron-cloud",
  "tasks",
  "welcome",
  "workshop",
  "anvil",
];

function Drawing() {
  const [k, setK] = useState(0);
  const [rows, setRows] = useState(24);
  const a = by(SHOW[k]!);
  useEffect(() => {
    if (rows >= 24) return;
    const t = setTimeout(() => setRows(rows + 1), 45);
    return () => clearTimeout(t);
  }, [rows]);
  const used = [...new Set(a.rows.join(""))].filter((c) => c !== ".");
  return (
    <section className="sec" id="drawing">
      <h2 className="h">Drawn pixel by pixel</h2>
      <div className="draw">
        <div className="canvas" style={{ ["--g" as string]: 24 }}>
          <Stamp
            stamp={{ ...a, rows: a.rows.map((r, y) => (y < rows ? r : ".".repeat(r.length))) }}
            size={456}
            title={a.label}
          />
        </div>
        <div className="draw-side">
          <p className="lead">
            A grid of 24 by 24, one shared palette of {Object.keys(PALETTE).length} colours, a dark
            outline of its own colour and light from the top left. Same detail everywhere, and only
            people have a face.
          </p>
          <div className="pal" aria-label="Colours of this drawing">
            {used.map((c) => (
              <i key={c} style={{ background: PALETTE[c] }} title={PALETTE[c]} />
            ))}
            <span>
              {used.length} colours in {a.label}
            </span>
          </div>
          <div className="picks">
            {SHOW.map((id, i) => (
              <button
                key={id}
                type="button"
                aria-pressed={i === k}
                aria-label={by(id).label}
                onClick={() => {
                  setK(i);
                  setRows(0);
                }}
              >
                <Stamp stamp={by(id)} size={48} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stick() {
  return (
    <section className="sec" id="stuck">
      <h2 className="h">Stuck where it matters</h2>
      <div className="three">
        <Card className="box">
          <div className="scene">
            <EmptyState
              title="No tasks yet"
              description="Create the first one, or import a list."
              action={
                <Button size="sm" variant="primary">
                  New task
                </Button>
              }
            />
            <Stuck id="nothing-here" size={72} tilt={-5} style={{ right: 16, top: 16 }} />
          </div>
          <div className="box-foot">
            <b>Empty screens</b>
          </div>
        </Card>
        <Card className="box">
          <div className="scene">
            <div className="welcome">
              <Stuck id="welcome" size={96} tilt={-4} />
              <h3>Welcome to Acme</h3>
              <p>Three apps are ready for your team.</p>
              <Button size="sm" variant="primary">
                Open the Hub
              </Button>
            </div>
          </div>
          <div className="box-foot">
            <b>First steps</b>
          </div>
        </Card>
        <Card className="box">
          <div className="scene">
            <div className="deploy">
              <div className="deploy-row">
                <span className="dot" />
                Deploy<b>live</b>
              </div>
              <div className="deploy-row">
                crm<span>v14</span>
              </div>
              <div className="deploy-row">
                tasks<span>v31</span>
              </div>
              <div className="deploy-row">
                knowledge<span>v8</span>
              </div>
            </div>
            <Stuck id="success" size={80} tilt={8} style={{ right: 20, bottom: 20 }} />
          </div>
          <div className="box-foot">
            <b>Good news</b>
          </div>
        </Card>
      </div>
    </section>
  );
}

function Families() {
  return (
    <section className="sec" id="families">
      <h2 className="h">The families</h2>
      <div className="fam">
        {FAMILIES.map((f) => {
          const all = STAMPS.filter((s) => s.family === f);
          return (
            <div key={f} className="fam-row">
              <b>
                {f}
                <span>{all.length}</span>
              </b>
              <div>
                {all.map((s) => (
                  <a key={s.name} href={`/explore#${s.name}`} title={s.label}>
                    <Stamp stamp={s} size={48} title={s.label} />
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const SNIPPET = `import { VaultStamp } from "@forgeron/stamps";
import { Stamp } from "@forgeron/stamps/react";

<Stamp stamp={VaultStamp} size={96} border="wide" />`;

function Install() {
  return (
    <section className="sec" id="install">
      <h2 className="h">Use them</h2>
      <div className="use">
        <div className="col">
          <p className="lead">Import only the stamps you use, as React or as plain SVG.</p>
          <CommandLine>bun add @forgeron/stamps</CommandLine>
          <CommandLine prompt="npm">npm i @forgeron/stamps</CommandLine>
        </div>
        <pre className="code">{SNIPPET}</pre>
      </div>
      <div className="cta">
        <p>{STAMPS.length} stamps, one grid.</p>
        <Button variant="primary" size="lg" href="/explore">
          Explore the stamps
        </Button>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <main className="pg">
      <Hero />
      <TwoSets />
      <Drawing />
      <Stick />
      <Families />
      <Install />
    </main>
  );
}
