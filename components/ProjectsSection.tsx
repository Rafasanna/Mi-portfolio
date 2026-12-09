import { ArrowUpRight, Award } from "lucide-react";
import type { CSSProperties } from "react";
import { LufinhaLink, LUFINHA_URL } from "@/components/LufinhaLink";
import { ProjectDetailsToggle } from "@/components/ProjectDetailsToggle";
import { SectionIntro } from "@/components/SectionIntro";
import { VisualImage } from "@/components/VisualImage";
import type { Locale } from "@/data/portfolioContent";
import { clientProjects, featuredProjects, type Project, type ProjectLinkKind } from "@/data/projects";
import { projectTranslations, translateTechnology } from "@/data/projectTranslations";

const copy = {
  es: {
    eyebrow: "PROYECTOS",
    title: "Software, productos y sitios en producción.",
    intro: "Sistemas de gestión, proyectos de innovación con IA y datos, apps móviles y trabajo para clientes reales.",
    featured: "Proyectos destacados",
    client: "Más trabajos para clientes",
    clientNote: "Sitios y tiendas online en producción para negocios reales.",
    context: { commercial: "Cliente", innovation: "Innovación", academic: "Académico" },
    team: { solo: "Individual", group: "Proyecto grupal" },
    withLufinha: "Con Lufinha Studio",
    links: { site: "Ver sitio", case: "Ver caso de estudio", demo: "Ver proyecto interactivo", linkedin: "Ver en LinkedIn", press: "Leer nota" },
    stackMore: (count: number) => `+${count}`
  },
  en: {
    eyebrow: "PROJECTS",
    title: "Software, products, and sites in production.",
    intro: "Management systems, innovation projects with AI and data, mobile apps, and work for real clients.",
    featured: "Featured projects",
    client: "More client work",
    clientNote: "Websites and online stores in production for real businesses.",
    context: { commercial: "Client work", innovation: "Innovation", academic: "Academic" },
    team: { solo: "Solo project", group: "Team project" },
    withLufinha: "With Lufinha Studio",
    links: { site: "View site", case: "View case study", demo: "View interactive project", linkedin: "View on LinkedIn", press: "Read coverage" },
    stackMore: (count: number) => `+${count}`
  }
} satisfies Record<Locale, unknown>;

type Copy = (typeof copy)["es"];

function localize(project: Project, locale: Locale) {
  const en = locale === "en" ? projectTranslations[project.slug] : undefined;
  return {
    title: en?.title ?? project.title,
    type: en?.type ?? project.type,
    description: en?.description ?? project.description,
    problem: en?.problem ?? project.problem,
    solution: en?.solution ?? project.solution,
    role: en?.role ?? project.role,
    architecture: en?.architecture ?? project.architecture,
    status: en?.status ?? project.status,
    highlight: en?.highlight ?? project.highlight,
    modules: en?.modules ?? project.modules,
    technologies: locale === "en" ? project.technologies.map(translateTechnology) : project.technologies
  };
}

function primaryLink(project: Project) {
  if (project.links?.length) return project.links[0];
  if (project.liveUrl) return { kind: "site" as ProjectLinkKind, url: project.liveUrl };
  if (project.caseUrl) return { kind: "case" as ProjectLinkKind, url: project.caseUrl };
  return undefined;
}

function accentStyle(project: Project) {
  return { "--project-accent": project.accent, "--project-accent-soft": project.accentSoft } as CSSProperties;
}

function ProjectMeta({ project, t }: { project: Project; t: Copy }) {
  return (
    <p className="feature-card__meta">
      <span>{t.context[project.context]}</span>
      <span aria-hidden="true">·</span>
      {project.team === "lufinha" ? <LufinhaLink /> : <span>{t.team[project.team]}</span>}
    </p>
  );
}

function FeaturedCard({ project, locale, t, lead }: { project: Project; locale: Locale; t: Copy; lead: boolean }) {
  const p = localize(project, locale);
  const link = primaryLink(project);
  const visibleStack = p.technologies.slice(0, lead ? 6 : 4);
  const hiddenStack = p.technologies.length - visibleStack.length;
  const image = (
    <VisualImage
      alt={p.title}
      className="feature-card__image"
      label={p.title}
      sizes={lead ? "(max-width: 1100px) 100vw, 640px" : "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 600px"}
      src={project.image}
    />
  );

  return (
    <article
      className={`feature-card reveal ${lead ? "feature-card--lead" : ""}`}
      id={`project-${project.slug}`}
      style={{ ...accentStyle(project), "--image-position": project.imagePosition ?? "50% 50%" } as CSSProperties}
    >
      <div className="feature-card__media">
        {link ? (
          <a aria-label={`${t.links[link.kind]}: ${p.title}`} href={link.url} rel="noopener noreferrer" tabIndex={-1} target="_blank">
            {image}
          </a>
        ) : (
          image
        )}
      </div>

      <div className="feature-card__body">
        <div className="feature-card__top">
          <ProjectMeta project={project} t={t} />
          {p.status ? (
            <p className={`feature-card__status feature-card__status--${p.status.kind}`}>{p.status.label}</p>
          ) : null}
        </div>

        <h4>{p.title}</h4>
        <p className="feature-card__type">{p.type}</p>
        <p className="feature-card__summary">{p.description}</p>

        {p.highlight ? (
          <p className="feature-card__highlight">
            <Award aria-hidden="true" size={15} strokeWidth={1.8} />
            {p.highlight}
          </p>
        ) : null}

        {lead && p.modules ? (
          <ul aria-label={locale === "en" ? "Modules" : "Módulos"} className="feature-card__modules">
            {p.modules.map((module) => <li key={module}>{module}</li>)}
          </ul>
        ) : null}

        <ul aria-label={locale === "en" ? "Technology" : "Tecnologías"} className="feature-card__stack">
          {visibleStack.map((tech) => <li key={tech}>{tech}</li>)}
          {hiddenStack > 0 ? <li className="feature-card__stack-more">{t.stackMore(hiddenStack)}</li> : null}
        </ul>

        <div className="feature-card__footer">
          {project.links?.length ? (
            <div className="feature-card__links">
              {project.links.map((item, index) => (
                <a
                  className={index === 0 ? "feature-card__cta" : "feature-card__link"}
                  href={item.url}
                  key={item.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {t.links[item.kind]}
                  <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          ) : null}
          <ProjectDetailsToggle
            architecture={p.architecture}
            isCollaborative={project.team !== "solo"}
            locale={locale}
            problem={p.problem}
            role={p.role}
            solution={p.solution}
            technologies={p.technologies}
          />
        </div>
      </div>
    </article>
  );
}

function ClientCard({ project, locale, t }: { project: Project; locale: Locale; t: Copy }) {
  const p = localize(project, locale);
  const link = primaryLink(project);
  const label = link ? `${t.links[link.kind]}: ${p.title}` : p.title;

  return (
    <article className="client-card reveal" style={accentStyle(project)}>
      <div className="client-card__media">
        <VisualImage alt={p.title} className="client-card__image" label={p.title} sizes="(max-width: 640px) 120px, (max-width: 1100px) 45vw, 300px" src={project.image} />
        {project.team === "lufinha" ? (
          <a className="client-card__studio" href={LUFINHA_URL} rel="noopener noreferrer" target="_blank">
            <span aria-hidden="true">LF</span>
            {t.withLufinha}
          </a>
        ) : null}
      </div>
      <div className="client-card__body">
        <p className="client-card__type">{p.type}</p>
        <h4>
          {link ? (
            <a aria-label={label} className="client-card__title-link" href={link.url} rel="noopener noreferrer" target="_blank">
              {p.title}
            </a>
          ) : (
            p.title
          )}
          {link ? <ArrowUpRight aria-hidden="true" className="client-card__arrow" size={18} strokeWidth={1.8} /> : null}
        </h4>
        <p className="client-card__summary">{p.description}</p>
        {project.team === "lufinha" ? (
          <a className="client-card__studio-line" href={LUFINHA_URL} rel="noopener noreferrer" target="_blank">
            {t.withLufinha}
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function ProjectsSection({ locale = "es" }: { locale?: Locale }) {
  const t = copy[locale];

  return (
    <section className="projects section-shell" id="proyectos">
      <SectionIntro eyebrow={t.eyebrow} text={t.intro} title={t.title} />

      <div className="projects-group">
        <div className="projects-group__head">
          <h3 className="projects-group__title">{t.featured}</h3>
          <span aria-hidden="true" className="projects-group__count">{String(featuredProjects.length).padStart(2, "0")}</span>
        </div>
        <div className="feature-grid">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.slug} lead={index === 0} locale={locale} project={project} t={t} />
          ))}
        </div>
      </div>

      <div className="projects-group projects-group--client">
        <div className="projects-group__head">
          <h3 className="projects-group__title">{t.client}</h3>
          <p className="projects-group__note">{t.clientNote}</p>
          <span aria-hidden="true" className="projects-group__count">{String(clientProjects.length).padStart(2, "0")}</span>
        </div>
        <div className="client-grid">
          {clientProjects.map((project) => (
            <ClientCard key={project.slug} locale={locale} project={project} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
