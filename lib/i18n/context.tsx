"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import { Language, Translations } from "./types";
import { idTranslations } from "./id";
import { enTranslations } from "./en";
import { getRouteSeo } from "../seo";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  dict: Translations;
  t: (path: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "idea_support_lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [language, setLanguageState] = useState<Language>("id");
  const [mounted, setMounted] = useState(false);

  // Default saat website dibuka adalah ID (Indonesia).
  // Menggunakan sessionStorage agar pilihan bahasa tetap aktif selama sesi browsing
  // dan perpindahan halaman/refresh, namun selalu kembali ke default ID saat website dibuka baru.
  useEffect(() => {
    setMounted(true);
    try {
      // Hapus sisa localStorage lama agar tidak memaksa bahasa Inggris saat web dibuka
      localStorage.removeItem(STORAGE_KEY);

      const sessionLang = sessionStorage.getItem(STORAGE_KEY) as Language | null;
      if (sessionLang === "en" || sessionLang === "id") {
        setLanguageState(sessionLang);
        document.documentElement.lang = sessionLang;
      } else {
        setLanguageState("id");
        document.documentElement.lang = "id";
      }
    } catch {
      // Abaikan jika ada batasan akses storage di browser
    }
  }, []);

  useEffect(() => {
    const seo = getRouteSeo(pathname, language);
    if (document.title !== seo.title) {
      document.title = seo.title;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && metaDesc.getAttribute("content") !== seo.description) {
      metaDesc.setAttribute("content", seo.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && ogTitle.getAttribute("content") !== seo.title) {
      ogTitle.setAttribute("content", seo.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && ogDesc.getAttribute("content") !== seo.description) {
      ogDesc.setAttribute("content", seo.description);
    }
  }, [pathname, language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      sessionStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // Ignore errors
    }
  };

  const dict = useMemo(() => {
    return language === "en" ? enTranslations : idTranslations;
  }, [language]);

  // Nested property lookup helper: t("nav.home")
  const t = (path: string, fallback?: string): string => {
    const keys = path.split(".");
    let current: any = dict;
    for (const key of keys) {
      if (current && typeof current === "object" && key in current) {
        current = current[key];
      } else {
        return fallback || path;
      }
    }
    return typeof current === "string" ? current : fallback || path;
  };

  return (
    <MotionConfig reducedMotion="user">
      <LanguageContext.Provider value={{ language, setLanguage, dict, t }}>
        {children}
      </LanguageContext.Provider>
    </MotionConfig>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Graceful fallback if used outside provider during SSR/testing
    return {
      language: "id" as Language,
      setLanguage: () => {},
      dict: idTranslations,
      t: (path: string, fallback?: string) => fallback || path,
    };
  }
  return context;
}

