"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import type { Locale } from "@/data/portfolioContent";

type ProjectDetailsToggleProps = {
  problem: string;
  solution: string;
  role?: string;
  architecture?: string;
  technologies?: string[];
  isCollaborative?: boolean;
  locale?: Locale;
  type?: string;
  description?: string;
};

export function ProjectDetailsToggle({
  problem,
  solution,
  role,
  architecture,
  technologies = [],
  isCollaborative = false,
  locale = "es",
  type,
  description
}: ProjectDetailsToggleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const en = locale === "en";

  return (
    <div className={`project-details-wrap ${isOpen ? "project-details-wrap--open" : ""}`}>
      <button
        aria-controls={panelId}
        aria-expanded={isOpen}
        className="project-details-toggle"
        onClick={() => setIsOpen((value) => !value)}
        type="button"
      >
        {isOpen ? (en ? "See less" : "Ver menos") : (en ? "See more" : "Ver más")}
        <ChevronDown aria-hidden="true" className="project-details-toggle__icon" size={16} strokeWidth={1.9} />
      </button>

      <div aria-hidden={!isOpen} className="project-details" id={panelId}>
        <div className="project-details__inner">
          {description ? (
            <div className="project-details__lead">
              {type ? <span>{type}</span> : null}
              <p>{description}</p>
            </div>
          ) : null}
          <div>
            <span>{en ? "Challenge" : "Problema"}</span>
            <p>{problem}</p>
          </div>
          {role ? (
            <div>
              <span>{en ? "My role" : "Mi rol"}</span>
              <p>{role}</p>
            </div>
          ) : null}
          <div>
            <span>{en ? (isCollaborative ? "What we built" : "What I built") : (isCollaborative ? "Qué hicimos" : "Qué hice")}</span>
            <p>{solution}</p>
          </div>
          {architecture ? (
            <div>
              <span>{en ? "Architecture" : "Arquitectura"}</span>
              <p>{architecture}</p>
            </div>
          ) : null}
          {technologies.length > 0 ? (
            <div>
              <span>{en ? "Technology" : "Tecnologías"}</span>
              <div className="tags">
                {technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
