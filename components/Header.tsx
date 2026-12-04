"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LANGUAGE_STORAGE_KEY } from "@/components/LanguagePreference";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function Header({ locale }: { locale: Locale; resumeAvailable?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const labels = portfolioContent[locale].nav;
  const links = [
    { label: labels.about, href: "#about" },
    { label: labels.experience, href: "#experience" },
    { label: labels.projects, href: "#proyectos" },
    { label: labels.achievements, href: "#achievements" },
    { label: labels.skills, href: "#skills" }
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const changeLanguage = (next: Locale) => {
    if (next === locale) return;
    try { window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next); } catch { /* Storage may be blocked. */ }
    window.location.assign(`${next === "es" ? "/es" : "/"}${window.location.hash}`);
  };

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""} ${open ? "site-header--open" : ""}`}>
      <div className="site-header__bar">
        <Link className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true">RS</span>
          <span className="brand__name">Rafaela Sanna<span aria-hidden="true">.</span></span>
        </Link>

        <nav className={`site-nav ${open ? "site-nav--open" : ""}`} aria-label={locale === "en" ? "Main navigation" : "Navegación principal"} id="main-navigation">
          {links.map((item, index) => (
            <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>
              <span aria-hidden="true" className="site-nav__num">{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </Link>
          ))}
          <div className="site-nav__footer">
            <Link className="site-nav__talk" href="#contact" onClick={() => setOpen(false)}>
              <span aria-hidden="true" className="talk-pill__dot" />
              {labels.talk}
            </Link>
            <div className="site-nav__socials">
              <a href="https://www.linkedin.com/in/rafaela-sanna-23a329371/" rel="noopener noreferrer" target="_blank">LinkedIn</a>
              <a href="https://github.com/Rafasanna" rel="noopener noreferrer" target="_blank">GitHub</a>
            </div>
          </div>
        </nav>

        <div className="site-header__actions">
          <div className="language-switch" role="group" aria-label={labels.language}>
            <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => changeLanguage("en")}>EN</button>
            <button type="button" lang="es" aria-pressed={locale === "es"} onClick={() => changeLanguage("es")}>ES</button>
          </div>
          <Link className="talk-pill" href="#contact" onClick={() => setOpen(false)}>
            <span className="talk-pill__dot" aria-hidden="true" />
            {labels.talk}
          </Link>
          <button
            className={`menu-button ${open ? "menu-button--open" : ""}`}
            type="button"
            aria-label={open ? labels.closeMenu : labels.menu}
            aria-controls="main-navigation"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          ><span /><span /></button>
        </div>
      </div>
    </header>
  );
}
