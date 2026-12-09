import { ArrowDown, ArrowRight, ArrowUpRight, Sparkle } from "lucide-react";
import { LUFINHA_URL } from "@/components/LufinhaLink";
import { PushPin } from "@/components/PushPin";
import { VisualImage } from "@/components/VisualImage";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function Hero({ locale }: { locale: Locale; resumeAvailable?: boolean }) {
  const content = portfolioContent[locale].hero;
  const [lead, highlight, close] = content.title;

  return (
    <section className="hero section-shell" id="home">
      <div className="hero__content reveal" id="sobre-mi">
        <p className="hero__chip">
          <Sparkle aria-hidden="true" size={13} strokeWidth={1.8} />
          {content.chip}
        </p>

        <h1 className="hero__title">
          <span>{lead}</span>{" "}
          <em>{highlight}</em>{" "}
          <span>{close}</span>
        </h1>

        <p className="hero__intro">{content.intro}</p>

        <div className="hero__actions">
          <a className="pill-cta" href="#proyectos">
            {content.work}
            <span className="pill-cta__icon" aria-hidden="true"><ArrowRight size={16} strokeWidth={2} /></span>
          </a>
          <a className="text-link" href="#contact">
            {content.connect}
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />
          </a>
        </div>

        <div className="hero__meta">
          <div aria-label={locale === "en" ? "Professional profiles" : "Perfiles profesionales"} className="hero__links" role="group">
            <a href="https://www.linkedin.com/in/rafaela-sanna-23a329371/" target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.8} />
            </a>
            <a href="https://github.com/Rafasanna" target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>

      <div className="hero__visual reveal reveal--delay">
        <PushPin className="hero__pin" />
        <div className="hero__portrait">
          <VisualImage alt={content.photo} label="Rafaela Sanna" priority quality={90} sizes="(max-width: 768px) 90vw, 480px" src="/images/rafayo.jpg" />
        </div>
        <a className="hero__badge" href={LUFINHA_URL} rel="noopener noreferrer" target="_blank">
          <span aria-hidden="true" />
          {content.badge}
        </a>
        <a className="hero__card" href="#education">
          <span className="hero__card-label">{content.cardLabel}</span>
          <strong>{content.cardTitle}</strong>
        </a>
      </div>

      <a className="hero__scroll" href="#about">
        {content.scroll}
        <ArrowDown aria-hidden="true" size={13} strokeWidth={1.8} />
      </a>
    </section>
  );
}
