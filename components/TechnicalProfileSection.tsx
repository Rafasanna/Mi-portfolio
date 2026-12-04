import { SectionIntro } from "@/components/SectionIntro";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function TechnicalProfileSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].skills;

  return (
    <section className="skill-profile section-shell" id="skills">
      <div id="perfil-tecnico"><SectionIntro eyebrow={content.eyebrow} title={content.title} /></div>
      <div className="skill-profile__legend reveal" aria-hidden="true">
        <span className="skill-profile__key">{content.applied}</span>
        <span className="skill-profile__key skill-profile__key--academic">{content.academic}</span>
      </div>
      <div className="skill-profile__list">
        {content.categories.map((category) => (
          <article className="skill-profile__row reveal" key={category.title}>
            <h3>{category.title}</h3>
            <ul className="skill-profile__tags">
              {category.applied.map((skill) => <li key={skill}>{skill}</li>)}
              {category.academic.map((skill) => (
                <li className="skill-profile__tag--academic" key={skill}>
                  {skill}
                  <span className="sr-only"> ({content.academic})</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
