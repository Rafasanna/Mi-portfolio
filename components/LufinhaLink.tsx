import type { ReactNode } from "react";

export const LUFINHA_URL = "https://www.lufinhastudio.dev/";
const NAME = "Lufinha Studio";

export function LufinhaLink({ children = NAME, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <a className={`lufinha-link ${className}`.trim()} href={LUFINHA_URL} rel="noopener noreferrer" target="_blank">
      {children}
    </a>
  );
}

// Renders a text and turns every "Lufinha Studio" mention into a link to the studio site.
export function WithLufinhaLinks({ text }: { text: string }) {
  const parts = text.split(NAME);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 ? <LufinhaLink /> : null}
        </span>
      ))}
    </>
  );
}
