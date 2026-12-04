import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { fontVariables } from "@/lib/fonts";
import { getPortfolioMetadata } from "@/lib/siteMetadata";
import "../globals.css";

export const metadata = getPortfolioMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <html className={fontVariables} lang="en"><body>{children}<Analytics /></body></html>;
}
