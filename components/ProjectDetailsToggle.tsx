"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/data/portfolioContent";

type ProjectDetailsToggleProps = {
  problem: string;
  solution: string;
  technologies?: string[];
  isCollaborative?: boolean;
  locale?: Locale;
  type?: string;
  description?: string;
};

export function ProjectDetailsToggle({
  problem,
  solution,
  technologies = [],
  isCollaborative = false,
  locale = "es",
  type,
  description
}: ProjectDetailsToggleProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`project-details-wrap ${isOpen ? "project-details-wrap--open" : ""}`}>
      <button
        className="project-details-toggle"
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
      >
        {isOpen ? (locale === "en" ? "See less" : "Ver menos") : (locale === "en" ? "See more" : "Ver más")}
        {isOpen ? (
          <ChevronUp aria-hidden="true" size={16} strokeWidth={1.9} />
        ) : (
          <ChevronDown aria-hidden="true" size={16} strokeWidth={1.9} />
        )}
      </button>

      <div className="project-details" aria-hidden={!isOpen}>
        <div className="project-details__inner">
        {description ? (
          <div className="project-details__lead">
            {type ? <span>{type}</span> : null}
            <p>{description}</p>
          </div>
        ) : null}
        <div>
          <span>{locale === "en" ? "Challenge" : "Problema"}</span>
          <p>{problem}</p>
        </div>
        <div>
          <span>{locale === "en" ? (isCollaborative ? "What we built" : "What I built") : (isCollaborative ? "Qué hicimos" : "Qué hice")}</span>
          <p>{solution}</p>
        </div>
        {technologies && technologies.length > 0 && (
          <div>
            <span>{locale === "en" ? "Technology" : "Tecnologías"}</span>
            <div className="tags">
              {technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
