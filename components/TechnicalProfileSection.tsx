import { SectionIntro } from "@/components/SectionIntro";
import { SkillExplorer } from "@/components/SkillExplorer";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function TechnicalProfileSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].skills;

  return (
    <section className="skill-profile section-shell" id="skills">
      <div id="perfil-tecnico"><SectionIntro eyebrow={content.eyebrow} title={content.title} /></div>
      <SkillExplorer
        academicLabel={content.academic}
        appliedLabel={content.applied}
        categories={content.categories}
        listLabel={content.title}
        toolsLabel={locale === "en" ? "tools" : "herramientas"}
      />
    </section>
  );
}
