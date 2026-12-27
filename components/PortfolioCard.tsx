"use client";

import React from "react";
import PortfolioPreview, { ProjectCategory } from "./PortfolioPreview";
import { MotionCard } from "./CardsReveal";
import { useLanguage } from "@/lib/i18n/context";

export interface PortfolioItem {
  id: string;
  category: ProjectCategory | string;
  categoryLabel?: string;
  title: string;
  description: string;
  extraInfo?: string;
  features?: string[];
  techStack?: string[];
  image?: string;
}

export interface PortfolioCardProps {
  item: PortfolioItem;
  onViewConcept: (item: PortfolioItem) => void;
}

export default function PortfolioCard({ item, onViewConcept }: PortfolioCardProps) {
  const { dict } = useLanguage();

  // Hanya tampilkan card proyek yang sudah memiliki gambar atau foto thumbnail
  if (!item.image || !item.image.trim()) {
    return null;
  }

  return (
    <MotionCard
      hoverY={-6}
      hoverScale={1.015}
      tapScale={0.985}
      className="rounded-3xl border border-[#D0E3F8] overflow-hidden shadow-xs hover:border-[#004CD3]/60 hover:shadow-xl transition-[border-color,box-shadow] duration-300 flex flex-col group h-full"
    >
      {/* Top Part: Seamless Mockup Preview Header */}
      <button
        type="button"
        onClick={() => onViewConcept(item)}
        className="block w-full text-left cursor-pointer focus:outline-none"
        aria-label={`${dict.portfolio.viewDetails} ${item.title}`}
      >
        <PortfolioPreview
          category={item.category}
          title={item.title}
          image={item.image}
        />
      </button>

      {/* Bottom Part: Connected White Text & Action Section */}
      <div className="flex-1 flex flex-col justify-between bg-white px-5 pb-5 pt-2 sm:px-6 sm:pb-6 sm:pt-2.5">
        {/* Content Section */}
        <div>
          {/* Category Badge */}
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <span className="bg-[#EDF5FE] text-[#004CD3] text-xs font-semibold px-3 py-1 rounded-full border border-[#CBDFF5] inline-flex items-center gap-1.5 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#004CD3]" />
              {dict.portfolio.categories[item.category as string] || item.category}
            </span>
            <span className="text-[11px] text-slate-400 font-medium truncate">
              {item.extraInfo || "Custom Solution"}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-slate-900 text-[17px] sm:text-[18.5px] leading-snug tracking-tight group-hover:text-[#004CD3] transition-colors line-clamp-2 min-h-[2.9rem] sm:min-h-[3.15rem]">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-slate-500 text-xs sm:text-[13.5px] leading-relaxed mt-2 mb-5 line-clamp-2 min-h-[2.5rem]">
            {item.description}
          </p>
        </div>

        {/* Bottom Action Row */}
        <div className="pt-4 border-t border-slate-100 mt-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <span className="w-4 h-4 rounded-full bg-[#EDF5FE] text-[#004CD3] flex items-center justify-center shrink-0">
              <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <span>{dict.portfolio.readyToDeploy}</span>
          </div>

          <button
            type="button"
            onClick={() => onViewConcept(item)}
            className="inline-flex items-center gap-1.5 border border-[#004CD3] text-[#004CD3] bg-white group-hover:bg-[#004CD3] group-hover:text-white rounded-full px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004CD3] cursor-pointer shadow-2xs shrink-0"
          >
            <span>{dict.portfolio.viewDetails}</span>
            <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </MotionCard>
  );
}
