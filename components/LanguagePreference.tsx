"use client";

import { useEffect } from "react";
import type { Locale } from "@/data/portfolioContent";

export const LANGUAGE_STORAGE_KEY = "rafaela-portfolio-language";

export function LanguagePreference({ locale }: { locale: Locale }) {
  useEffect(() => {
    try {
      const preferred = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (locale === "en" && preferred === "es" && window.location.pathname === "/") {
        window.location.replace(`/es${window.location.search}${window.location.hash}`);
        return;
      }
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, locale);
    } catch {
      // Language selection still works when storage is unavailable.
    }
  }, [locale]);

  return null;
}
