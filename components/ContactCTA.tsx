import { ResumeAction } from "@/components/ResumeAction";
import { portfolioContent, type Locale } from "@/data/portfolioContent";

export function ContactCTA({ locale, resumeAvailable }: { locale: Locale; resumeAvailable: boolean }) {
  const content = portfolioContent[locale].contact;

  return (
    <section className="contact contact-profile section-shell" id="contact">
      <div className="contact__inner reveal" id="contacto">
        <p className="eyebrow">{content.eyebrow}</p>
        <h2>{content.title}</h2>
        <p>{content.description}</p>
        <div className="contact-profile__interests">{content.interests.map((interest) => <span key={interest}>{interest}</span>)}</div>
        <div className="contact-profile__actions">
          <a className="button button--light" href="mailto:rafaelasanna1511@gmail.com">{content.email}</a>
          <a className="button button--social" href="https://www.linkedin.com/in/rafaela-sanna-23a329371/" target="_blank" rel="noopener noreferrer">{content.linkedin}</a>
          <ResumeAction available={resumeAvailable} className="button button--social" label={content.resume} locale={locale} />
        </div>
      </div>
    </section>
  );
}
