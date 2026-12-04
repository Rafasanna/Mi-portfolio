import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { getPortfolioMetadata } from "@/lib/siteMetadata";
import "../globals.css";
import "../portfolio.css";

export const metadata = getPortfolioMetadata("es");

export default function SpanishLayout({ children }: { children: ReactNode }) {
  return <html lang="es"><body>{children}<Analytics /></body></html>;
}
