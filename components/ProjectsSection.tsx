import { Button } from "@/components/Button";
import { ProjectDetailsToggle } from "@/components/ProjectDetailsToggle";
import { SectionIntro } from "@/components/SectionIntro";
import { VisualImage } from "@/components/VisualImage";
import { projects } from "@/data/projects";
import { ExternalLink } from "lucide-react";
import type { CSSProperties } from "react";

export function ProjectsSection() {
  return (
    <section className="projects section-shell" id="proyectos">
      <SectionIntro
        eyebrow="PROYECTOS"
        title="Proyectos destacados"
        text="Una selección de trabajos donde el diseño, el desarrollo y la lógica de sistemas se combinan para resolver necesidades reales."
      />

      <div className="projects__list">
        {projects.map((project, index) => {
          const projectImage = (
            <VisualImage
              alt={project.title === "Azul Sanna" ? "Sitio web Azul Sanna" : project.title}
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
                {project.liveUrl ? (
                  <a
                    aria-label={`Ver sitio de ${project.title}`}
                    className="project-image-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {projectImage}
                    <span>Ver sitio</span>
                  </a>
                ) : (
                  projectImage
                )}
              </div>
              <div className="project-card__content">
                <div className="project-card__meta">
                  <p className="project-type">{project.type}</p>
                  <span aria-hidden="true" className="project-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{project.title}</h3>
                {project.collaboration ? (
                  <p className="project-collaboration">
                    Proyecto desarrollado por{" "}
                    <a href="#lufinha-studio">Lufinha Studio</a>
                  </p>
                ) : null}
                <p>{project.description}</p>

                <ProjectDetailsToggle
                  isCollaborative={Boolean(project.collaboration)}
                  problem={project.problem}
                  solution={project.solution}
                  technologies={project.technologies}
                />
                <div className="project-card__actions">
                  {project.liveUrl ? (
                    <Button
                      href={project.liveUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                      variant={index % 2 === 0 ? "primary" : "secondary"}
                    >
                      Ver sitio
                      <ExternalLink aria-hidden="true" size={15} strokeWidth={1.8} />
                    </Button>
                  ) : (
                    <span className="button button--secondary button--disabled">Próximamente</span>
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
