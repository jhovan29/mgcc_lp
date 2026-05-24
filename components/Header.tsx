"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="top">
      <nav className="nav" aria-label="Main navigation">
        <Link className="nav__brand" href="#top" onClick={closeMenu}>
          <span className="nav__brand-mark" aria-hidden="true">
            ✝
          </span>
          <span className="nav__brand-text">
            {SITE.shortName}
            <br />
            <small>Church of Christ</small>
          </span>
        </Link>

        <button
          type="button"
          className={`nav__toggle${menuOpen ? " is-active" : ""}`}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav__menu${menuOpen ? " is-open" : ""}`} id="nav-menu">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={"cta" in link && link.cta ? "nav__cta" : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
