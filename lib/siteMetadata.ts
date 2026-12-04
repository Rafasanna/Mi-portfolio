import type { Metadata } from "next";
import type { Locale } from "@/data/portfolioContent";

export function getSiteOrigin(): string | undefined {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const candidate = configured || (vercel ? `https://${vercel}` : "https://portfolio-rs-eight.vercel.app");

  if (!candidate) return undefined;
  try {
    const url = new URL(candidate);
    if (url.protocol !== "https:") return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

const descriptions = {
  en: "Software developer and Systems Analyst based in Argentina, passionate about building technology products, SaaS, artificial intelligence, data, and business innovation.",
  es: "Desarrolladora de software y Analista de Sistemas en Argentina, interesada en crear productos tecnológicos, SaaS e innovación a través de la inteligencia artificial, los datos y los negocios."
};

const titles = {
  en: "Rafaela Sanna | Software Developer, Systems Analyst & Product Builder",
  es: "Rafaela Sanna | Desarrolladora de Software, Analista de Sistemas y Creadora de Productos"
};

export function getPortfolioMetadata(locale: Locale): Metadata {
  const origin = getSiteOrigin();
  const path = locale === "en" ? "/" : "/es";
  const url = origin ? `${origin}${path}` : undefined;
  const image = origin ? `${origin}/images/rafayo.jpg` : undefined;

  return {
    title: titles[locale],
    description: descriptions[locale],
    metadataBase: origin ? new URL(origin) : undefined,
    alternates: origin ? {
      canonical: url,
      languages: { "en-US": `${origin}/`, "es-AR": `${origin}/es`, "x-default": `${origin}/` }
    } : undefined,
    keywords: locale === "en"
      ? ["Rafaela Sanna", "software developer", "systems analyst", "product builder", "SaaS", "artificial intelligence", "data", "Argentina"]
      : ["Rafaela Sanna", "desarrolladora de software", "analista de sistemas", "productos digitales", "SaaS", "inteligencia artificial", "datos"],
    icons: { icon: "/favicon.png", shortcut: "/favicon.png", apple: "/favicon.png" },
    openGraph: {
      title: titles[locale],
      description: descriptions[locale],
      type: "profile",
      siteName: "Rafaela Sanna",
      locale: locale === "en" ? "en_US" : "es_AR",
      alternateLocale: locale === "en" ? ["es_AR"] : ["en_US"],
      url,
      images: image ? [{ url: image, alt: "Rafaela Sanna" }] : undefined
    },
    twitter: { card: "summary_large_image", title: titles[locale], description: descriptions[locale], images: image ? [image] : undefined },
    robots: { index: true, follow: true }
  };
}
