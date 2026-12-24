import { Logo, MadeInFrance, SiteFooter, SiteHeader } from "@forgeron/ui";

// The frame of the site is the kit's, as on every Forgeron site. Rendered on the server.

export function Header({ current }: { current?: string }) {
  return (
    <SiteHeader
      site="stamps"
      current={current}
      action={{ label: "Install", href: "/#install" }}
      nav={[
        { label: "Overview", href: "/" },
        { label: "Explore", href: "/explore" },
      ]}
    />
  );
}

export function Footer() {
  return (
    <SiteFooter
      current="stamps"
      own={{
        title: "Stamps",
        links: [
          { label: "Explore", href: "/explore" },
          { label: "Install", href: "/#install" },
          { label: "Source", href: "https://github.com/forgeronsh/stamps", external: true },
        ],
      }}
    />
  );
}

/** The footer of the catalog: a tool, not a page to read, so one line. */
export function MiniFooter() {
  return (
    <footer className="ex-foot">
      <span className="ex-foot-l">
        <Logo variant="symbol" size={14} aria-hidden="true" role="presentation" />
        <a href="https://forgeron.sh">Forgeron</a>
        <span>© 2026 · Apache 2.0</span>
      </span>
      <MadeInFrance />
    </footer>
  );
}
