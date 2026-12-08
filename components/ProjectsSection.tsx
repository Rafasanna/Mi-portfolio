import { ProjectDetailsToggle } from "@/components/ProjectDetailsToggle";
import { SectionIntro } from "@/components/SectionIntro";
import { VisualImage } from "@/components/VisualImage";
import { projects } from "@/data/projects";
import { projectTranslations, translateTechnology } from "@/data/projectTranslations";
import type { Locale } from "@/data/portfolioContent";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

export function ProjectsSection({ locale = "es" }: { locale?: Locale }) {
  return (
    <section className="projects section-shell" id="proyectos">
      <SectionIntro
        eyebrow={locale === "en" ? "PROJECTS" : "PROYECTOS"}
        title={locale === "en" ? "Selected work" : "Proyectos destacados"}
        text={locale === "en" ? "Client work and products where design, development, and systems thinking meet real needs." : "Trabajos para clientes y productos donde el diseño, el desarrollo y la lógica de sistemas resuelven necesidades reales."}
      />

      <div className="projects__list">
        {projects.map((project, index) => {
          const translated = locale === "en" ? projectTranslations[project.title] : undefined;
          const projectUrl = project.liveUrl ?? project.caseUrl;
          const onLinkedIn = !project.liveUrl && Boolean(project.caseUrl?.includes("linkedin.com"));
          const projectLinkLabel = onLinkedIn
            ? (locale === "en" ? "View on LinkedIn" : "Ver en LinkedIn")
            : locale === "en" ? (project.liveUrl ? "View site" : "View case study") : (project.liveUrl ? "Ver sitio" : "Ver caso");
          const projectImage = (
            <VisualImage
              alt={project.title === "Azul Sanna" && locale === "es" ? "Sitio web Azul Sanna" : project.title}
              className="project-visual"
              label={project.title}
              sizes="(max-width: 768px) 100vw, 38vw"
              src={project.image}
            />
          );

          return (
            <article
              className="project-card reveal"
              key={project.title}
              style={{
                "--project-accent": project.accent,
                "--project-accent-soft": project.accentSoft
              } as CSSProperties}
            >
              <div className="project-card__media">
                {project.collaboration ? (
                  <span className="project-card__studio">
                    <span aria-hidden="true">LF</span>
                    {locale === "en" ? "With Lufinha Studio" : "Con Lufinha Studio"}
                  </span>
                ) : null}
                {projectUrl ? (
                  <a
                    aria-label={`${projectLinkLabel} de ${project.title}`}
                    className="project-image-link"
                    href={projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {projectImage}
                    <span>{projectLinkLabel}</span>
                  </a>
                ) : (
                  projectImage
                )}
              </div>
              <div className="project-card__content">
                <div className="project-card__meta">
                  <p className="project-type">
                    {translated?.type ?? project.type}
                  </p>
                  <span aria-hidden="true" className="project-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="project-card__heading">
                  <h3>{project.title}</h3>
                  {projectUrl ? (
                    <a
                      aria-label={`${projectLinkLabel}: ${project.title}`}
                      className="project-card__link"
                      href={projectUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />
                    </a>
                  ) : null}
                </div>
                <p className="project-card__desc">{translated?.description ?? project.description}</p>

                <ProjectDetailsToggle
                  description={translated?.description ?? project.description}
                  type={translated?.type ?? project.type}
                  isCollaborative={Boolean(project.collaboration || project.teamProject)}
                  locale={locale}
                  problem={translated?.problem ?? project.problem}
                  solution={translated?.solution ?? project.solution}
                  technologies={locale === "en" ? project.technologies.map(translateTechnology) : project.technologies}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
