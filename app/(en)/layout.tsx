import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { getPortfolioMetadata } from "@/lib/siteMetadata";
import "../globals.css";
import "../portfolio.css";

export const metadata = getPortfolioMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}<Analytics /></body></html>;
}
