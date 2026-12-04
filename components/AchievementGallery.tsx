import Image from "next/image";

type Photo = { src: string; alt: string; position?: string };

// Shows only the first photo of each achievement, fixed (no carousel).
export function AchievementGallery({ photos }: { photos: readonly Photo[]; label?: string }) {
  const photo = photos[0];
  if (!photo) return null;

  return (
    <div className="achievements-profile__gallery">
      <a className="is-active" href={photo.src} rel="noopener noreferrer" target="_blank">
        <Image
          alt={photo.alt}
          fill
          sizes="(max-width: 920px) 90vw, 30vw"
          src={photo.src}
          style={photo.position ? { objectPosition: photo.position } : undefined}
        />
      </a>
    </div>
  );
}
