"use client";

import { useTranslations, useLocale } from "next-intl";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import LocaleSwitcher from "./LocaleSwitcher";
import { profile } from "@/content/profile";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sections = ["about", "projects", "experience", "contact"] as const;

  const links = sections.map((key) => ({
    key,
    href: isHome ? `#${key}` : `/${locale}#${key}`,
  }));

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(13,17,23,0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href={`/${locale}`}
          className="text-sm font-mono font-bold tracking-tight"
          style={{ color: "var(--accent-green)" }}
        >
          <span style={{ color: "var(--text-muted)" }}>~/</span>
          {profile.name.split(" ")[0].toLowerCase()}
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="text-xs font-mono transition-colors hover:text-white"
              style={{ color: "var(--text-secondary)" }}
            >
              <span style={{ color: "var(--accent-green)" }}>./</span>
              {t(key)}
            </a>
          ))}
          <LocaleSwitcher />
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-3">
          <LocaleSwitcher />
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="p-2 rounded-md"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Toggle menu"
          >
            <span className="block w-5 h-0.5 mb-1.5 transition-all" style={{ background: "var(--text-secondary)" }} />
            <span className="block w-5 h-0.5 mb-1.5 transition-all" style={{ background: "var(--text-secondary)" }} />
            <span className="block w-5 h-0.5 transition-all" style={{ background: "var(--text-secondary)" }} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="md:hidden border-t px-4 py-4 flex flex-col gap-4"
          style={{
            background: "var(--bg-secondary)",
            borderColor: "var(--border)",
          }}
        >
          {links.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-mono"
              style={{ color: "var(--text-secondary)" }}
            >
              <span style={{ color: "var(--accent-green)" }}>$ </span>
              {t(key)}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
