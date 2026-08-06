import Image from "next/image";
import { ExternalLink, UsersRound } from "lucide-react";

const members = [
  {
    name: "Rafaela Sanna",
    linkedin: "https://www.linkedin.com/in/rafaela-sanna-23a329371/"
  },
  {
    name: "Luca Saboredo",
    linkedin: "https://www.linkedin.com/in/luca-saboredo-066b242a8/"
  }
];

export function LufinhaStudioSection() {
  return (
    <section className="studio section-shell" id="lufinha-studio">
      <div className="studio__card reveal">
        <div className="studio__identity" aria-hidden="true">
          <div className="studio__logo-wrap">
            <Image
              alt=""
              className="studio__logo"
              height={1254}
              sizes="(max-width: 768px) 72vw, 330px"
              src="/images/lufinha-studio-logo.png"
              width={1254}
            />
          </div>
        </div>

        <div className="studio__content">
          <p className="eyebrow">TRABAJO EN EQUIPO</p>
          <div className="studio__title-row">
            <UsersRound aria-hidden="true" size={25} strokeWidth={1.7} />
            <h2>Lufinha Studio</h2>
          </div>
          <p className="studio__lead">Dos personas, un mismo equipo.</p>
          <p className="studio__description">
            Lufinha Studio es el equipo digital que formamos Rafaela Sanna y Luca
            Saboredo. Trabajamos juntos en cada proyecto para diseñar y desarrollar
            sitios web, tiendas online y sistemas a medida, combinando análisis,
            diseño y tecnología.
          </p>

          <div className="studio__members" aria-label="Integrantes de Lufinha Studio">
            {members.map((member) => (
              <a
                className="studio__member"
                href={member.linkedin}
                key={member.name}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>LinkedIn</span>
                <strong>{member.name}</strong>
                <ExternalLink aria-hidden="true" size={16} strokeWidth={1.8} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
