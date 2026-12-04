"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LANGUAGE_STORAGE_KEY } from "@/components/LanguagePreference";
import { ResumeAction } from "@/components/ResumeAction";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function Header({ locale, resumeAvailable }: { locale: Locale; resumeAvailable: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const labels = portfolioContent[locale].nav;
  const links = [
    { label: labels.home, href: "#home" },
    { label: labels.about, href: "#about" },
    { label: labels.experience, href: "#experience" },
    { label: labels.projects, href: "#proyectos" },
    { label: labels.achievements, href: "#achievements" },
    { label: labels.skills, href: "#skills" },
    { label: labels.contact, href: "#contact" }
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
    <header className={`site-header portfolio-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <Link className="brand" href="#home" onClick={() => setOpen(false)}>Rafaela Sanna</Link>
      <nav className={`nav portfolio-nav ${open ? "nav--open" : ""}`} aria-label={locale === "en" ? "Main navigation" : "Navegación principal"} id="main-navigation">
        {links.map((item) => <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
      </nav>
      <div className="portfolio-header__actions">
        <div className="language-switch" role="group" aria-label={labels.language}>
          <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => changeLanguage("en")}>EN</button>
          <span aria-hidden="true">/</span>
          <button type="button" lang="es" aria-pressed={locale === "es"} onClick={() => changeLanguage("es")}>ES</button>
        </div>
        <ResumeAction available={resumeAvailable} className="portfolio-header__resume" label={labels.resume} locale={locale} />
        <button
          className={`menu-button ${open ? "menu-button--open" : ""}`}
          type="button"
          aria-label={open ? labels.closeMenu : labels.menu}
          aria-controls="main-navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        ><span /><span /></button>
      </div>
    </header>
  );
}
