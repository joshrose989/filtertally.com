import Link from "next/link";

const links = [
  { href: "/#calculator", label: "Calculator" },
  { href: "/#matcher", label: "5-year cost" },
  { href: "/models", label: "Models" },
  { href: "/guides", label: "Guides" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-baseline gap-2 no-underline">
          <span className="serif text-2xl tracking-tight">FilterTally</span>
          <span className="hidden text-sm text-muted lg:inline">
            Room sizing & 5-year cost
          </span>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-sm font-semibold">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="no-underline hover:text-teal">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
