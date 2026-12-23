"use client";

import Link from "next/link";
import { useRef } from "react";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/chi-sono", label: "Chi sono" },
  { href: "/progetti", label: "Progetti" },
  { href: "/brochure", label: "Brochure" },
];

export function SiteHeader() {
  const mobileNavigation = useRef<HTMLDetailsElement>(null);

  function closeMobileNavigation() {
    if (mobileNavigation.current) {
      mobileNavigation.current.open = false;
    }
  }

  return (
    <header className="site-header">
      <Link
        className="brand"
        href="/"
        aria-label="Riccardo Orsini, home"
        onClick={closeMobileNavigation}
      >
        <img src="/logo.png" alt="" />
        <span>
          Riccardo Orsini
          <small>Photographer</small>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Navigazione principale">
        {navigation.map((item) => (
          <Link href={item.href} key={item.href}>{item.label}</Link>
        ))}
      </nav>
      <Link className="header-cta" href="/brochure#contatti">
        Parliamone <span className="arrow-glyph" aria-hidden="true">↗︎</span>
      </Link>
      <details className="mobile-nav" ref={mobileNavigation}>
        <summary>
          <span className="menu-open-label">Menu</span>
          <span className="menu-close-label">Chiudi</span>
          <span className="menu-toggle-icon" aria-hidden="true" />
        </summary>
        <nav aria-label="Navigazione mobile">
          {navigation.map((item, index) => (
            <Link
              href={item.href}
              key={item.href}
              onClick={closeMobileNavigation}
            >
              <span className="nav-index">0{index + 1}</span>{item.label}
            </Link>
          ))}
          <Link
            className="mobile-nav__cta"
            href="/brochure#contatti"
            onClick={closeMobileNavigation}
          >
            Prenota un incontro
            <span className="arrow-glyph" aria-hidden="true">↗︎</span>
          </Link>
        </nav>
      </details>
    </header>
  );
}
