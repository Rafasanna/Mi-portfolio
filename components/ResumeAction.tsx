import { portfolioContent, type Locale } from "@/data/portfolioContent";

type ResumeActionProps = {
  locale: Locale;
  available: boolean;
  className?: string;
  label?: string;
};

export const RESUME_PATH = "/rafaela-sanna-resume-en.pdf";

export function ResumeAction({ locale, available, className = "", label }: ResumeActionProps) {
  const text = label ?? portfolioContent[locale].hero.resume;

  if (available) {
    return <a className={className} download href={RESUME_PATH}>{text}</a>;
  }

  return (
    <button className={`${className} resume-action--pending`.trim()} disabled title={portfolioContent[locale].resumePending} type="button">
      {text}
      <span className="sr-only">{portfolioContent[locale].resumePending}</span>
    </button>
  );
}
