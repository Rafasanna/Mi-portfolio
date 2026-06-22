import type { CSSProperties } from "react";

const differences = [
  {
    title: "Asesoramiento desde cero",
    text: "Si no sabés exactamente qué necesitás, te ayudo a ordenar la idea, definir prioridades y pensar una solución posible para tu negocio."
  },
  {
    title: "Acompañamiento inicial",
    text: "Durante el primer mes de uso te acompaño gratis para resolver dudas, ajustar detalles simples y ayudarte a usar la web o herramienta con tranquilidad."
  }
];

export function DifferenceSection() {
  return (
    <section className="difference section-shell" id="diferencial">
      <div className="difference__heading reveal">
        <p className="eyebrow">DIFERENCIAL</p>
        <h2>Por qué trabajar conmigo</h2>
        <p>No solo desarrollo una web: te ayudo a pensarla, ordenarla y convertirla en una herramienta útil.</p>
      </div>

      <div className="difference__grid difference__grid--desktop">
        {differences.map((item, index) => (
          <article
            className="difference-card difference-card--featured reveal"
            key={item.title}
            style={{ "--i": index } as CSSProperties}
          >
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className="difference__mobile-view">
        <div className="difference__featured-stack">
          {differences.map((item, index) => (
            <article
              className="difference-card difference-card--featured reveal"
              key={item.title}
              style={{ "--i": index } as CSSProperties}
            >
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
