import { SectionIntro } from "@/components/SectionIntro";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function AboutSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].about;

  return (
    <section className="about-profile section-shell" id="about">
      <SectionIntro eyebrow={content.eyebrow} title={content.title} />
      <div className="about-profile__grid">
        <div className="about-profile__story reveal">
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <aside className="about-profile__note reveal">
          <span aria-hidden="true" className="about-profile__asterisk">✳</span>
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
      <SectionIntro eyebrow={content.eyebrow} title={content.title} text={content.intro} />
      <div className="experience-profile__timeline">
        {content.roles.map((role) => (
          <article className="experience-profile__item reveal" id={role.organization === "Lufinha Studio" ? "lufinha-studio" : undefined} key={role.organization}>
            <div className="experience-profile__rail" aria-hidden="true"><span /></div>
            <div className="experience-profile__meta">
              <p>{role.organization}</p>
              <span>{role.status}</span>
            </div>
            <div className="experience-profile__body">
              <h3>{role.role}</h3>
              <p>{role.description}</p>
              <ul>{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AchievementsSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].achievements;

  return (
    <section className="achievements-profile section-shell" id="achievements">
      <SectionIntro eyebrow={content.eyebrow} title={content.title} text={content.intro} />
      <div className="achievements-profile__grid">
        {content.cards.map((card) => (
          <article className="achievements-profile__card reveal" key={card.event}>
            <div className="achievements-profile__top"><span>{card.event}</span><time>{card.year}</time></div>
            <h3>{card.recognition}</h3>
            <p>{card.description}</p>
            {"evidenceUrl" in card && <a className="achievements-profile__evidence" href={card.evidenceUrl} target="_blank" rel="noopener noreferrer">{content.evidenceLabel}</a>}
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
          <p className="education-profile__university">{content.university}</p>
          <div className="education-profile__degree"><h3>{content.degree}</h3><span>{content.degreeStatus}</span></div>
          <div className="education-profile__degree"><h3>{content.qualification}</h3><span>{content.qualificationStatus}</span></div>
          <p className="education-profile__description">{content.description}</p>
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
