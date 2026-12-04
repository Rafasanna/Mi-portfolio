import fs from "node:fs";
import path from "node:path";
import { AboutSection, AchievementsSection, EducationSection, ExperienceSection, InterestsSection } from "@/components/ProfileSections";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LanguagePreference } from "@/components/LanguagePreference";
import { PositioningSection } from "@/components/PositioningSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { RESUME_PATH } from "@/components/ResumeAction";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TechnicalProfileSection } from "@/components/TechnicalProfileSection";
import type { Locale } from "@/data/portfolioContent";
import { getSiteOrigin } from "@/lib/siteMetadata";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const resumeAvailable = fs.existsSync(path.join(process.cwd(), "public", RESUME_PATH.slice(1)));
  const origin = getSiteOrigin();
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rafaela Sanna",
    jobTitle: locale === "en" ? "Software Developer and Systems Analyst" : "Desarrolladora de Software y Analista de Sistemas",
    description: locale === "en" ? "Software developer, Systems Analyst, and product builder based in Argentina." : "Desarrolladora de software, Analista de Sistemas y creadora de productos en Argentina.",
    ...(origin ? { url: `${origin}${locale === "en" ? "/" : "/es"}` } : {}),
    image: origin ? `${origin}/images/rafayo.jpg` : undefined,
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Autónoma de Entre Ríos" },
    sameAs: ["https://github.com/Rafasanna", "https://www.linkedin.com/in/rafaela-sanna-23a329371/"]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <LanguagePreference locale={locale} />
      <ScrollReveal />
      <Header locale={locale} resumeAvailable={resumeAvailable} />
      <main>
        <Hero locale={locale} resumeAvailable={resumeAvailable} />
        <AboutSection locale={locale} />
        <ExperienceSection locale={locale} />
        <ProjectsSection locale={locale} />
        <AchievementsSection locale={locale} />
        <EducationSection locale={locale} />
        <TechnicalProfileSection locale={locale} />
        <InterestsSection locale={locale} />
        <PositioningSection locale={locale} />
        <ContactCTA locale={locale} resumeAvailable={resumeAvailable} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
