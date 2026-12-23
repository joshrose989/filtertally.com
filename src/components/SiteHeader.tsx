"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";

const links = [
  { href: "/#calculator", label: "Calculator" },
  { href: "/#matcher", label: "5-year cost" },
  { href: "/models", label: "Models" },
  { href: "/guides", label: "Guides" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <Link href="/" className="no-underline" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="desktop-nav flex items-center gap-5 text-sm font-bold">
          {links.map((link) => (
            <NavItem key={link.href} href={link.href} label={link.label} />
          ))}
          <Link
            href="/#calculator"
            className="btn btn-primary text-sm"
            onClick={(event) => scrollToHash(event, "calculator")}
          >
            Size a room
          </Link>
        </nav>
        <div className="mobile-nav">
          <button
            type="button"
            className="btn btn-secondary px-3 py-2 text-sm"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="mobile-menu"
          className="wrap mb-3 grid gap-1 rounded-2xl border border-line bg-card p-3"
        >
          {links.map((link) => (
            <NavItem
              key={link.href}
              href={link.href}
              label={link.label}
              className="rounded-xl px-3 py-2.5 text-sm font-bold no-underline hover:bg-paper"
              onNavigate={() => setOpen(false)}
            />
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function NavItem({
  href,
  label,
  className = "no-underline hover:text-teal",
  onNavigate,
}: {
  href: string;
  label: string;
  className?: string;
  onNavigate?: () => void;
}) {
  const hash = href.includes("#") ? href.split("#")[1] : "";

  return (
    <Link
      href={href}
      className={className}
      onClick={(event) => {
        if (hash) scrollToHash(event, hash, onNavigate);
        else onNavigate?.();
      }}
    >
      {label}
    </Link>
  );
}

function scrollToHash(
  event: { preventDefault: () => void },
  hash: string,
  onNavigate?: () => void,
) {
  if (window.location.pathname !== "/") {
    onNavigate?.();
    return;
  }
  const target = document.getElementById(hash);
  if (!target) {
    onNavigate?.();
    return;
  }
  event.preventDefault();
  onNavigate?.();
  window.setTimeout(() => {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `/#${hash}`);
  }, 40);
}
