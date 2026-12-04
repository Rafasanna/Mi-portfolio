import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function PositioningSection({ locale }: { locale: Locale }) {
  const content = portfolioContent[locale].beyond;

  return (
    <section className="positioning beyond-profile section-shell" id="beyond-code">
      <div className="positioning__inner reveal">
        <p className="eyebrow">{content.eyebrow}</p>
        <h2>{content.title}</h2>
        <p className="beyond-profile__description">{content.description}</p>
        <div className="beyond-profile__questions">
          {content.questions.map((question) => <p key={question}>{question}</p>)}
        </div>
      </div>
    </section>
  );
}
