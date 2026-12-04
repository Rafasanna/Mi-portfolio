import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/siteMetadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin) return [];

  const languages = { "en-US": `${origin}/`, "es-AR": `${origin}/es` };
  return [
    { url: `${origin}/`, alternates: { languages }, changeFrequency: "monthly", priority: 1 },
    { url: `${origin}/es`, alternates: { languages }, changeFrequency: "monthly", priority: 0.8 }
  ];
}
