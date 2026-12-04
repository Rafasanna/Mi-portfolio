import { Button } from "@/components/Button";
import { ProjectDetailsToggle } from "@/components/ProjectDetailsToggle";
import { SectionIntro } from "@/components/SectionIntro";
import { VisualImage } from "@/components/VisualImage";
import { projects } from "@/data/projects";
import { projectTranslations, translateTechnology } from "@/data/projectTranslations";
import type { Locale } from "@/data/portfolioContent";
import { ExternalLink } from "lucide-react";
import type { CSSProperties } from "react";

export function ProjectsSection({ locale = "es" }: { locale?: Locale }) {
  return (
    <section className="projects section-shell" id="proyectos">
      <SectionIntro
        eyebrow={locale === "en" ? "PROJECTS" : "PROYECTOS"}
        title={locale === "en" ? "Selected work" : "Proyectos destacados"}
        text={locale === "en" ? "Real products and client work where software, systems thinking, and design meet practical needs." : "Una selección de trabajos donde el diseño, el desarrollo y la lógica de sistemas se combinan para resolver necesidades reales."}
      />

      <div className="projects__list">
        {projects.map((project, index) => {
          const translated = locale === "en" ? projectTranslations[project.title] : undefined;
          const projectUrl = project.liveUrl ?? project.caseUrl;
          const projectLinkLabel = locale === "en" ? (project.liveUrl ? "View site" : "View case study") : (project.liveUrl ? "Ver sitio" : "Ver caso");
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
                  <p className="project-type">{translated?.type ?? project.type}</p>
                  <span aria-hidden="true" className="project-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{project.title}</h3>
                {project.collaboration ? (
                  <p className="project-collaboration">
                    {locale === "en" ? "Built with" : "Proyecto desarrollado por"}{" "}
                    <a href="#lufinha-studio">Lufinha Studio</a>
                  </p>
                ) : null}
                <p>{translated?.description ?? project.description}</p>

                <ProjectDetailsToggle
                  isCollaborative={Boolean(project.collaboration)}
                  locale={locale}
                  problem={translated?.problem ?? project.problem}
                  solution={translated?.solution ?? project.solution}
                  technologies={locale === "en" ? project.technologies.map(translateTechnology) : project.technologies}
                />
                <div className="project-card__actions">
                  {projectUrl ? (
                    <Button
                      href={projectUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                      variant={index % 2 === 0 ? "primary" : "secondary"}
                    >
                      {projectLinkLabel}
                      <ExternalLink aria-hidden="true" size={15} strokeWidth={1.8} />
                    </Button>
                  ) : (
                    <span className="button button--secondary button--disabled">{locale === "en" ? "Coming soon" : "Próximamente"}</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
