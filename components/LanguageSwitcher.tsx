"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/context";

export interface LanguageSwitcherProps {
  className?: string;
  isScrolled?: boolean;
  compact?: boolean;
}

export default function LanguageSwitcher({
  className = "",
  isScrolled = false,
  compact = false,
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  const handleToggle = () => {
    setLanguage(language === "id" ? "en" : "id");
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={
          language === "id"
            ? "ID — Beralih ke English (EN)"
            : "EN — Switch to Indonesian (ID)"
        }
        title={
          language === "id"
            ? "Beralih ke English (EN)"
            : "Switch to Bahasa Indonesia (ID)"
        }
        className={`inline-flex items-center justify-center h-[44px] px-3.5 rounded-full bg-white/75 backdrop-blur-xl border border-white/80 ring-1 ring-[#004CD3]/12 shadow-[0_10px_26px_-8px_rgba(0,60,160,0.2)] text-[#004CD3] hover:bg-[#004CD3] hover:text-white text-xs font-bold tracking-wide transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004CD3]/60 cursor-pointer select-none ${className}`}
      >
        <span>{language === "id" ? "ID" : "EN"}</span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language Selector"
      className={`inline-flex items-center justify-center rounded-full border px-3.5 sm:px-4 shrink-0 select-none transition-all duration-300 ${
        isScrolled
          ? "h-[64px] sm:h-[72px] md:h-[64px] bg-white/80 md:bg-white/70 backdrop-blur-xl md:backdrop-blur-2xl border-white/80 md:border-white/90 ring-1 ring-[#004CD3]/10 md:ring-[#004CD3]/12 shadow-[0_12px_32px_-8px_rgba(0,60,160,0.16),0_2px_6px_-1px_rgba(0,60,160,0.06)] md:shadow-[0_20px_48px_-10px_rgba(0,60,160,0.26),0_4px_12px_-2px_rgba(0,60,160,0.08)]"
          : "h-[64px] sm:h-[72px] bg-white/80 backdrop-blur-xl border-white/80 ring-1 ring-[#004CD3]/10 shadow-[0_12px_32px_-8px_rgba(0,60,160,0.16),0_2px_6px_-1px_rgba(0,60,160,0.06)]"
      } ${className}`}
    >
      {/* Single Toggle Button styled exactly like the original Navbar Contact Us button */}
      <button
        type="button"
        onClick={handleToggle}
        aria-label={
          language === "id"
            ? "ID — Beralih ke English (EN)"
            : "EN — Switch to Indonesian (ID)"
        }
        title={
          language === "id"
            ? "Beralih ke English (EN)"
            : "Switch to Bahasa Indonesia (ID)"
        }
        className="inline-flex items-center justify-center px-5 py-2.5 bg-[#004CD3] hover:bg-[#003BAA] text-white text-[15px] font-semibold rounded-full transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004CD3]/60 shadow-sm cursor-pointer whitespace-nowrap"
      >
        <span
          key={language}
          className="transition-all duration-150 ease-out inline-block"
        >
          {language === "id" ? "ID" : "EN"}
        </span>
      </button>
    </div>
  );
}
