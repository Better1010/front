"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "@/locales/en";
import bn from "@/locales/bn";

export type Language = "en" | "bn";

const languages: Record<Language, typeof en> = { en, bn };

/** Deep merge: fallback first, then overlay primary. Missing keys in primary use fallback. Arrays of objects are merged element-wise so missing fields in BN fall back to EN. */
function deepMergeTranslations<T>(fallback: T, primary: T): T {
  if (primary == null) return fallback;
  // Merge arrays of objects element-by-element so each item gets fallback for missing/empty fields
  if (Array.isArray(primary) && Array.isArray(fallback)) {
    const len = Math.max(primary.length, fallback.length);
    const result: unknown[] = [];
    for (let i = 0; i < len; i++) {
      const p = (primary as unknown[])[i];
      const f = (fallback as unknown[])[i];
      if (p != null && typeof p === "object" && !Array.isArray(p) && f != null && typeof f === "object") {
        result.push(deepMergeTranslations(f as T, p as T));
      } else {
        const use = p ?? f;
        result.push(use != null && typeof use === "string" && use.trim() === "" ? f : use);
      }
    }
    return result as T;
  }
  if (Array.isArray(primary)) return primary.length ? primary : fallback;
  if (typeof primary === "object" && typeof fallback === "object") {
    const result = { ...fallback } as T;
    for (const key of Object.keys(primary) as (keyof T)[]) {
      const primaryVal = (primary as Record<keyof T, unknown>)[key];
      const fallbackVal = (fallback as Record<keyof T, unknown>)[key];
      if (primaryVal !== undefined && primaryVal !== null) {
        if (
          typeof primaryVal === "object" &&
          !Array.isArray(primaryVal) &&
          primaryVal !== null &&
          typeof fallbackVal === "object" &&
          fallbackVal !== null
        ) {
          (result as Record<keyof T, unknown>)[key] = deepMergeTranslations(
            fallbackVal as T,
            primaryVal as T
          ) as T[keyof T];
        } else {
          // Use fallback when primary value is empty string so BN never shows blank
          const use =
            typeof primaryVal === "string" && primaryVal.trim() === "" ? fallbackVal : primaryVal;
          (result as Record<keyof T, unknown>)[key] = use;
        }
      }
    }
    return result;
  }
  return primary;
}

type LanguageContextType = {
  lang: Language;
  t: typeof en;
  switchLanguage: (l: Language) => void;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Language | null;
    if (saved && (saved === "en" || saved === "bn")) {
      setLang(saved);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.lang = lang;
    }
  }, [lang, mounted]);

  const t = useMemo(
    () => (lang === "en" ? en : deepMergeTranslations(en, bn)),
    [lang]
  );

  const switchLanguage = (l: Language) => {
    setLang(l);
    if (typeof window !== "undefined") {
      localStorage.setItem("lang", l);
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, t, switchLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
