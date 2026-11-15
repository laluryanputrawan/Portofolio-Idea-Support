"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { Language, Translations } from "./types";
import { idTranslations } from "./id";
import { enTranslations } from "./en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  dict: Translations;
  t: (path: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "idea_support_lang";
const MANUAL_OVERRIDE_KEY = "idea_support_manual_override";

/**
 * Mendeteksi bahasa default berdasarkan pengaturan bahasa browser pengguna
 * (Automatic Browser Language Detection).
 *
 * Ketentuan:
 * 1. Jika browser pengguna menggunakan bahasa Indonesia (`id`), tampilkan Bahasa Indonesia.
 * 2. Jika browser pengguna menggunakan bahasa Inggris (`en`), tampilkan Bahasa Inggris.
 * 3. Jika browser menggunakan bahasa lain yang tidak didukung, gunakan Bahasa Indonesia sebagai default.
 * 4. Gunakan `navigator.language` atau `navigator.languages` untuk mendeteksi bahasa browser.
 */
export function detectBrowserLanguage(): Language {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return "id";
  }

  // 1. Ambil preferensi bahasa dari navigator.languages atau navigator.language
  let detectedLocale = "";

  if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
    detectedLocale = navigator.languages[0] || "";
  }

  if (!detectedLocale && navigator.language) {
    detectedLocale = navigator.language;
  }

  if (!detectedLocale && (navigator as any).userLanguage) {
    detectedLocale = (navigator as any).userLanguage;
  }

  if (!detectedLocale && (navigator as any).browserLanguage) {
    detectedLocale = (navigator as any).browserLanguage;
  }

  const normalized = (detectedLocale || "").toLowerCase().trim();

  // 1. Jika bahasa browser adalah Indonesia (id, id-ID, in, in-ID)
  if (
    normalized === "id" ||
    normalized.startsWith("id-") ||
    normalized === "in" ||
    normalized.startsWith("in-")
  ) {
    return "id";
  }

  // 2. Jika bahasa browser adalah Inggris (en, en-US, en-GB, dll.)
  if (normalized === "en" || normalized.startsWith("en-")) {
    return "en";
  }

  // 3. Jika bahasa lain yang tidak didukung -> default Bahasa Indonesia ('id')
  return "id";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("id");
  const [mounted, setMounted] = useState(false);

  // Terapkan pengaturan bahasa secara otomatis saat pertama kali website dibuka
  useEffect(() => {
    setMounted(true);
    try {
      // Hapus cache storage lama
      localStorage.removeItem(STORAGE_KEY);

      // Periksa apakah user pernah melakukan override manual pada sesi tab ini
      const manualLang = sessionStorage.getItem(MANUAL_OVERRIDE_KEY) as Language | null;
      let targetLang: Language;

      if (manualLang === "en" || manualLang === "id") {
        targetLang = manualLang;
      } else {
        // Otomatis deteksi bahasa browser saat pertama kali website dibuka
        targetLang = detectBrowserLanguage();
      }

      setLanguageState(targetLang);
      document.documentElement.lang = targetLang;
    } catch {
      const fallbackLang = detectBrowserLanguage();
      setLanguageState(fallbackLang);
      if (typeof document !== "undefined") {
        document.documentElement.lang = fallbackLang;
      }
    }

    // Mendengarkan perubahan preferensi bahasa browser pengguna secara dinamis
    const handleLanguageChange = () => {
      try {
        const manual = sessionStorage.getItem(MANUAL_OVERRIDE_KEY);
        if (!manual) {
          const newLang = detectBrowserLanguage();
          setLanguageState(newLang);
          document.documentElement.lang = newLang;
        }
      } catch {
        const newLang = detectBrowserLanguage();
        setLanguageState(newLang);
      }
    };

    window.addEventListener("languagechange", handleLanguageChange);
    return () => {
      window.removeEventListener("languagechange", handleLanguageChange);
    };
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      sessionStorage.setItem(MANUAL_OVERRIDE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // Abaikan jika ada batasan akses storage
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
    <LanguageContext.Provider value={{ language, setLanguage, dict, t }}>
      {children}
    </LanguageContext.Provider>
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
