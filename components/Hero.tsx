import { ResumeAction } from "@/components/ResumeAction";
import { VisualImage } from "@/components/VisualImage";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function Hero({ locale, resumeAvailable }: { locale: Locale; resumeAvailable: boolean }) {
  const content = portfolioContent[locale].hero;

  return (
    <section className="hero hero-profile section-shell" id="home">
      <div className="hero__content reveal" id="sobre-mi">
        <p className="hero-profile__role">{content.role}</p>
        <h1>Rafaela Sanna<span aria-hidden="true">.</span></h1>
        <p className="hero-profile__headline">{content.headline}</p>
        <p className="hero__text">{content.description}</p>
        <p className="hero-profile__secondary">{content.second}</p>
        <div className="hero-profile__actions">
          <a className="button button--primary" href="#proyectos">{content.work}</a>
          <ResumeAction available={resumeAvailable} className="button button--secondary" label={content.resume} locale={locale} />
          <a className="button button--ghost" href="#contact">{content.connect}</a>
        </div>
        <div className="hero-profile__meta">
          <span>{content.location}</span>
          <div aria-label={locale === "en" ? "Professional profiles" : "Perfiles profesionales"} className="hero-profile__socials" role="group">
            <a href="https://github.com/Rafasanna" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/rafaela-sanna-23a329371/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="hero__visual hero-profile__visual reveal reveal--delay">
        <VisualImage alt={content.photo} label="Rafaela Sanna" priority sizes="(max-width: 768px) 70vw, 34vw" src="/images/rafayo.jpg" />
        <span className="hero-profile__portrait-caption">Rafaela Sanna · Argentina</span>
      </div>
    </section>
  );
}
