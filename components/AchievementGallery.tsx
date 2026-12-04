"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Photo = { src: string; alt: string };

export function AchievementGallery({ photos, label }: { photos: readonly Photo[]; label: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (photos.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % photos.length), 5000);
    return () => window.clearInterval(timer);
  }, [photos.length, paused]);

  return (
    <div
      className="achievements-profile__gallery"
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {photos.map((photo, index) => (
        <a
          aria-hidden={index !== active}
          className={index === active ? "is-active" : undefined}
          href={photo.src}
          key={photo.src}
          rel="noopener noreferrer"
          tabIndex={index === active ? 0 : -1}
          target="_blank"
        >
          <Image alt={photo.alt} fill sizes="(max-width: 920px) 90vw, 30vw" src={photo.src} />
        </a>
      ))}
      {photos.length > 1 ? (
        <div className="achievements-profile__dots" role="group" aria-label={label}>
          {photos.map((photo, index) => (
            <button
              aria-label={`${index + 1} / ${photos.length}`}
              aria-pressed={index === active}
              key={photo.src}
              onClick={() => setActive(index)}
              type="button"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
