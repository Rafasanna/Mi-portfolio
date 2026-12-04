"use client";

import { useRef, useState, type KeyboardEvent } from "react";

type Category = {
  title: string;
  applied: readonly string[];
  academic: readonly string[];
};

type SkillExplorerProps = {
  categories: readonly Category[];
  appliedLabel: string;
  academicLabel: string;
  toolsLabel: string;
  listLabel: string;
};

export function SkillExplorer({ categories, appliedLabel, academicLabel, toolsLabel, listLabel }: SkillExplorerProps) {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (index: number) => {
    const next = (index + categories.length) % categories.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      focusTab(index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(categories.length - 1);
    }
  };

  return (
    <div className="skill-explorer reveal">
      <div className="skill-explorer__tabs" role="tablist" aria-label={listLabel} aria-orientation="vertical">
        {categories.map((category, index) => {
          const selected = index === active;
          const total = category.applied.length + category.academic.length;
          return (
            <button
              aria-controls={`skill-panel-${index}`}
              aria-selected={selected}
              className="skill-explorer__tab"
              id={`skill-tab-${index}`}
              key={category.title}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              ref={(element) => { tabs.current[index] = element; }}
              role="tab"
              tabIndex={selected ? 0 : -1}
              type="button"
            >
              <span className="skill-explorer__num">{String(index + 1).padStart(2, "0")}</span>
              <span className="skill-explorer__name">{category.title}</span>
              <span className="skill-explorer__count">{total}</span>
            </button>
          );
        })}
      </div>

      {categories.map((category, index) => {
        const tools = [
          ...category.applied.map((name) => ({ name, academic: false })),
          ...category.academic.map((name) => ({ name, academic: true }))
        ];
        return (
          <div
            aria-labelledby={`skill-tab-${index}`}
            className="skill-explorer__panel"
            hidden={index !== active}
            id={`skill-panel-${index}`}
            key={category.title}
            role="tabpanel"
          >
            <p className="skill-explorer__meta">
              <span>{String(index + 1).padStart(2, "0")} — {category.title}</span>
              <span>{tools.length} {toolsLabel}</span>
            </p>
            <ul className="skill-explorer__tools">
              {tools.map((tool, toolIndex) => (
                <li
                  className={tool.academic ? "skill-explorer__tool skill-explorer__tool--academic" : "skill-explorer__tool"}
                  key={tool.name}
                  style={{ animationDelay: `${toolIndex * 45}ms` }}
                >
                  {tool.name}
                  {tool.academic ? <span className="sr-only"> ({academicLabel})</span> : null}
                </li>
              ))}
            </ul>
            <p className="skill-explorer__legend" aria-hidden="true">
              <span>{appliedLabel}</span>
              <span className="skill-explorer__legend-academic">{academicLabel}</span>
            </p>
          </div>
        );
      })}
    </div>
  );
}
