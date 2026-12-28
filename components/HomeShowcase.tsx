"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import WordReveal from "./WordReveal";
import ScrollReveal from "./ScrollReveal";
import { CardsReveal, MotionCard } from "./CardsReveal";
import PortfolioCard, { PortfolioItem } from "./PortfolioCard";
import ConceptModal from "./ConceptModal";
import ContactModal from "./ContactModal";
import { portfolioData } from "@/lib/portfolioData";

const FEATURED_IDS = [
  "porto-platinum-world",
  "porto-lawyer-legal",
  "porto-mob-raevel",
];

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "landing-page": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="8" y1="14" x2="16" y2="14" />
    </svg>
  ),
  "company-profile": (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  saas: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  custom: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
};

export default function HomeShowcase() {
  const { dict } = useLanguage();
  const [selectedConcept, setSelectedConcept] = useState<PortfolioItem | null>(null);
  const [conceptModalOpen, setConceptModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const featuredProjects = FEATURED_IDS.map((id) =>
    portfolioData.find((item) => item.id === id)
  )
    .filter((item): item is PortfolioItem => Boolean(item))
    .map((item) => {
      const projDict = dict.portfolio.projects[item.id];
      if (!projDict) return item;
      return {
        ...item,
        title: projDict.title,
        description: projDict.description,
        extraInfo: projDict.extraInfo,
        features: projDict.features,
      };
    });

  const handleViewConcept = (item: PortfolioItem) => {
    setSelectedConcept(item);
    setConceptModalOpen(true);
  };

  return (
    <div className="w-full max-w-[1298px] mx-auto px-4 sm:px-6 min-[1340px]:px-0 space-y-20 sm:space-y-24 pt-12 sm:pt-16 pb-16 sm:pb-24">
      {/* 1. RINGKASAN LAYANAN */}
      <section id="layanan" aria-label={dict.home.servicesBadge}>
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-[#38BDF8] font-bold text-lg leading-none">[</span>
            <span className="text-[#004CD3] font-bold text-xs sm:text-sm tracking-[0.2em] uppercase">
              {dict.home.servicesBadge}
            </span>
            <span className="text-[#38BDF8] font-bold text-lg leading-none">]</span>
          </div>
          <WordReveal
            as="h2"
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight"
          >
            {dict.home.servicesTitle}
          </WordReveal>
          <ScrollReveal delay={0.1} distance={14}>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {dict.home.servicesSubtitle}
            </p>
          </ScrollReveal>
        </div>

        <CardsReveal
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
          staggerDelay={0.07}
        >
          {dict.services.cards.map((service) => (
            <MotionCard
              key={service.id}
              hoverY={-6}
              hoverScale={1.015}
              className="bg-white rounded-3xl border border-[#D0E3F8] p-6 shadow-xs hover:border-[#004CD3]/60 hover:shadow-xl transition-[border-color,box-shadow] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#EDF5FE] border border-[#CBDFF5] text-[#004CD3] flex items-center justify-center group-hover:bg-[#004CD3] group-hover:text-white transition-colors">
                    {SERVICE_ICONS[service.id] || SERVICE_ICONS["landing-page"]}
                  </div>
                  {service.badge && (
                    <span className="text-[10px] font-bold text-[#004CD3] bg-[#EDF5FE] border border-[#CBDFF5] px-2.5 py-1 rounded-full">
                      {service.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-slate-900 text-lg leading-snug mb-2 group-hover:text-[#004CD3] transition-colors">
                  {service.name}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>
              </div>
              <ul className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-600">
                {service.features.slice(0, 3).map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#004CD3] shrink-0" />
                    <span className="truncate">{feat}</span>
                  </li>
                ))}
              </ul>
            </MotionCard>
          ))}
        </CardsReveal>

        <ScrollReveal delay={0.12} distance={14} className="mt-8 text-center">
          <Link
            href="/layanan"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-[#004CD3] text-[#004CD3] hover:text-white border border-[#004CD3] font-semibold text-sm transition-all duration-200 shadow-xs"
          >
            <span>{dict.home.servicesCta}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </ScrollReveal>
      </section>

      {/* 2. PORTOFOLIO PILIHAN */}
      <section id="portofolio" aria-label={dict.home.portfolioBadge}>
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-[#38BDF8] font-bold text-lg leading-none">[</span>
            <span className="text-[#004CD3] font-bold text-xs sm:text-sm tracking-[0.2em] uppercase">
              {dict.home.portfolioBadge}
            </span>
            <span className="text-[#38BDF8] font-bold text-lg leading-none">]</span>
          </div>
          <WordReveal
            as="h2"
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight"
          >
            {dict.home.portfolioTitle}
          </WordReveal>
          <ScrollReveal delay={0.1} distance={14}>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {dict.home.portfolioSubtitle}
            </p>
          </ScrollReveal>
        </div>

        <CardsReveal
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          staggerDelay={0.08}
        >
          {featuredProjects.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              onViewConcept={handleViewConcept}
            />
          ))}
        </CardsReveal>

        <ScrollReveal delay={0.12} distance={14} className="mt-8 text-center">
          <Link
            href="/portofolio"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-[#004CD3] text-[#004CD3] hover:text-white border border-[#004CD3] font-semibold text-sm transition-all duration-200 shadow-xs"
          >
            <span>{dict.home.portfolioCta}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </ScrollReveal>
      </section>

      {/* 3. CTA SECTION */}
      <ScrollReveal distance={22}>
        <section
          aria-label={dict.home.ctaTitle}
          className="bg-white rounded-3xl sm:rounded-[36px] border border-[#D0E3F8] p-8 sm:p-12 lg:p-14 text-center shadow-xs relative overflow-hidden"
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <WordReveal
              as="h2"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight"
            >
              {dict.home.ctaTitle}
            </WordReveal>
            <p className="mt-3.5 text-slate-600 text-sm sm:text-base leading-relaxed">
              {dict.home.ctaSubtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#004CD3] hover:bg-[#003B86] text-white text-sm sm:text-base font-semibold rounded-full shadow-md shadow-blue-500/20 transition-all"
              >
                {dict.home.ctaPrimary}
              </Link>
              <Link
                href="/layanan"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white hover:bg-slate-50 text-slate-800 text-sm sm:text-base font-semibold rounded-full border border-[#D0E3F8] shadow-xs transition-all"
              >
                {dict.home.ctaSecondary}
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {selectedConcept && (
        <ConceptModal
          isOpen={conceptModalOpen}
          onClose={() => setConceptModalOpen(false)}
          title={selectedConcept.title}
          category={selectedConcept.category}
          description={selectedConcept.description}
          features={selectedConcept.features}
          techStack={selectedConcept.techStack}
          image={selectedConcept.image}
          onConsult={() => {
            setConceptModalOpen(false);
            setContactModalOpen(true);
          }}
        />
      )}

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        serviceTitle={selectedConcept ? selectedConcept.title : "Konsultasi"}
        category={selectedConcept?.category || "Website"}
      />
    </div>
  );
}
