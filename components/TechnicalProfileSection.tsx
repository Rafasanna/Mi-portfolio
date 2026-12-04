import { SectionIntro } from "@/components/SectionIntro";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function TechnicalProfileSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].skills;

  return (
    <section className="skill-profile section-shell" id="skills">
      <div id="perfil-tecnico"><SectionIntro eyebrow={content.eyebrow} title={content.title} text={content.intro} /></div>
      <div className="skill-profile__grid">
        {content.categories.map((category) => (
          <article className="skill-profile__card reveal" key={category.title}>
            <h3>{category.title}</h3>
            {category.applied.length > 0 && <div className="skill-profile__group"><p>{content.applied}</p><div className="skill-profile__tags">{category.applied.map((skill) => <span key={skill}>{skill}</span>)}</div></div>}
            {category.academic.length > 0 && <div className="skill-profile__group"><p>{content.academic}</p><div className="skill-profile__tags skill-profile__tags--academic">{category.academic.map((skill) => <span key={skill}>{skill}</span>)}</div></div>}
          </article>
        ))}
      </div>
    </section>
  );
}
