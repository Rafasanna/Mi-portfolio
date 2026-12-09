import Image from "next/image";
import { AchievementGallery } from "@/components/AchievementGallery";
import { LufinhaLink, WithLufinhaLinks } from "@/components/LufinhaLink";
import { PushPin } from "@/components/PushPin";
import { SectionIntro } from "@/components/SectionIntro";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function AboutSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].about;

  return (
    <section className="about-profile section-shell" id="about">
      <SectionIntro eyebrow={content.eyebrow} title={content.title} />
      <div className="about-profile__grid">
        <div className="about-profile__story reveal">
          {content.paragraphs.map((paragraph) => <p key={paragraph}><WithLufinhaLinks text={paragraph} /></p>)}
        </div>
        <aside className="about-profile__note reveal">
          <PushPin className="about-profile__pin" />
          <div className="about-profile__photo">
            <Image alt={content.photoAlt} fill sizes="(max-width: 800px) 90vw, 30vw" src="/images/rafaela-at-event.jpeg" />
          </div>
          <p>{content.note}</p>
        </aside>
      </div>
    </section>
  );
}

export function ExperienceSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].experience;

  return (
    <section className="experience-profile section-shell" id="experience">
      <div className="experience-profile__panel">
      <SectionIntro eyebrow={content.eyebrow} title={content.title} />
      <div className="experience-profile__timeline">
        {content.roles.map((role) => (
          <article className="experience-profile__item reveal" id={role.organization === "Lufinha Studio" ? "lufinha-studio" : undefined} key={role.organization}>
            <div className="experience-profile__rail" aria-hidden="true"><span /></div>
            <div className="experience-profile__meta">
              <p>{role.organization === "Lufinha Studio" ? <LufinhaLink /> : role.organization}</p>
              <span>{role.status}</span>
            </div>
            <div className="experience-profile__body">
              <h3>{role.role}</h3>
              <p>{role.description}</p>
              <ul className="experience-profile__tags">{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}

export function AchievementsSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].achievements;

  return (
    <section className="achievements-profile section-shell" id="achievements">
      <SectionIntro eyebrow={content.eyebrow} title={content.title} />
      <div className="achievements-profile__grid">
        {content.cards.map((card) => (
          <article className="achievements-profile__card reveal" key={card.event}>
            {card.gallery.length > 0 ? (
              <AchievementGallery label={locale === "en" ? "Photos" : "Fotos"} photos={card.gallery} />
            ) : null}
            <div className="achievements-profile__top"><span>{card.event}</span><time>{card.year}</time></div>
            <h3>{card.recognition}</h3>
            <p>{card.description}</p>
            {("evidenceUrl" in card || "certificateUrl" in card) ? (
              <div className="achievements-profile__links">
                {"evidenceUrl" in card && typeof card.evidenceUrl === "string" && <a className="achievements-profile__evidence" href={card.evidenceUrl} target="_blank" rel="noopener noreferrer">{content.evidenceLabel}</a>}
                {"certificateUrl" in card && typeof card.certificateUrl === "string" && <a className="achievements-profile__evidence" href={card.certificateUrl} target="_blank" rel="noopener noreferrer">{content.certificateLabel}</a>}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

export function EducationSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].education;

  return (
    <section className="education-profile section-shell" id="education">
      <SectionIntro eyebrow={content.eyebrow} title={content.title} />
      <div className="education-profile__grid">
        <div className="education-profile__main reveal">
          <a
            aria-label={`${content.university} · ${locale === "en" ? "Faculty of Science and Technology" : "Facultad de Ciencia y Tecnología"}`}
            className="education-profile__logo"
            href="https://fcyt.uader.edu.ar/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <Image alt="" height={160} src="/images/uader-logo.png" width={788} />
            <span aria-hidden="true" className="education-profile__logo-divider" />
            <span aria-hidden="true" className="education-profile__logo-fcyt">FCyT</span>
          </a>
          <div className="education-profile__degree"><h3>{content.degree}</h3><span>{content.degreeStatus}</span></div>
          <div className="education-profile__degree"><h3>{content.qualification}</h3><span>{content.qualificationStatus}</span></div>
        </div>
        <div className="education-profile__areas reveal">
          <h3>{content.areasLabel}</h3>
          <div className="education-profile__tags">{content.areas.map((area) => <span key={area}>{area}</span>)}</div>
        </div>
      </div>
    </section>
  );
}

export function InterestsSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].interests;

  return (
    <section className="interests-profile section-shell" id="interests">
      <SectionIntro eyebrow={content.eyebrow} title={content.title} text={content.intro} />
      <div className="interests-profile__grid">
        {content.items.map((item) => (
          <article className="interests-profile__item reveal" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
