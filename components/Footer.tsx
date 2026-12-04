import Link from "next/link";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function Footer({ locale }: { locale: Locale }) {
  const { nav, footer } = portfolioContent[locale];
  const links = [
    { label: nav.home, href: "#home" },
    { label: nav.about, href: "#about" },
    { label: nav.experience, href: "#experience" },
    { label: nav.projects, href: "#proyectos" },
    { label: nav.achievements, href: "#achievements" },
    { label: nav.skills, href: "#skills" },
    { label: nav.contact, href: "#contact" }
  ];

  return (
    <footer className="footer portfolio-footer">
      <div className="portfolio-footer__identity"><Link className="brand" href="#home">Rafaela Sanna</Link><p>{footer.tagline}</p></div>
      <nav aria-label={locale === "en" ? "Footer navigation" : "Navegación del pie de página"}>
        {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
      </nav>
      <div className="footer__meta">
        <a href="mailto:rafaelasanna1511@gmail.com">rafaelasanna1511@gmail.com</a>
        <div className="footer__socials">
          <a href="https://github.com/Rafasanna" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/rafaela-sanna-23a329371/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/rafaelasanna" target="_blank" rel="noopener noreferrer">X</a>
        </div>
        <p>© {new Date().getFullYear()} · {footer.copyright}</p>
      </div>
    </footer>
  );
}
