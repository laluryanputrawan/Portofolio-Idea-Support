"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n/context";
import ScrollReveal from "./ScrollReveal";

export function DompuLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap py-1 ${className}`}>
      <img
        src="/assets/clients/dompu-logo.png"
        alt="Pemerintah Kabupaten Dompu"
        className="h-8 sm:h-9 w-auto object-contain shrink-0"
      />
      <div className="flex flex-col text-left leading-tight shrink-0 whitespace-nowrap">
        <span className="font-bold text-[9px] sm:text-[10px] tracking-wider text-slate-500 uppercase font-sans">
          PEMKAB
        </span>
        <span className="font-extrabold tracking-tight text-[#1E3A8A] text-base sm:text-lg font-sans leading-none">
          DOMPU
        </span>
      </div>
    </div>
  );
}

export function LawyerLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center shrink-0 whitespace-nowrap py-1 ${className}`}>
      <img
        src="/assets/clients/lawyer-shield.png"
        alt="Lawyer"
        className="h-8 sm:h-9 w-auto object-contain shrink-0"
      />
    </div>
  );
}

export function QuickTopUpLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 shrink-0 whitespace-nowrap py-1 ${className}`}>
      <img
        src="/assets/clients/quick-topup-transparent.png"
        alt="Quick TopUp"
        className="h-8 sm:h-9 w-auto object-contain shrink-0"
      />
    </div>
  );
}

export function RaevelLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 shrink-0 whitespace-nowrap py-1 ${className}`}>
      <img
        src="/assets/clients/raevel-logo.png"
        alt="Raevel"
        className="h-7 sm:h-8 w-auto object-contain shrink-0"
      />
      <span className="font-extrabold tracking-tight text-[#7C3AED] text-lg sm:text-xl font-sans shrink-0 whitespace-nowrap leading-none">
        Raevel
      </span>
    </div>
  );
}

export function PlatinumWorldLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap py-1 ${className}`}>
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#111111] border border-[#D4AF37]/70 flex items-center justify-center shrink-0 shadow-2xs">
        <svg className="w-4 h-4 text-[#EAB308]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l3.2 5.2L21 7l-2.2 10H5.2L3 7l5.8 1.2L12 3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 20h12" />
        </svg>
      </div>
      <div className="flex flex-col text-left leading-tight shrink-0 whitespace-nowrap">
        <span className="font-extrabold tracking-tight text-slate-900 text-sm sm:text-[15px] font-sans leading-none">
          PLATINUM WORLD
        </span>
        <span className="font-semibold text-[9px] tracking-[0.16em] text-[#B45309] uppercase mt-0.5">
          Wedding &amp; Decor
        </span>
      </div>
    </div>
  );
}

export function TantowiTravelLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap py-1 ${className}`}>
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#0F3D57] flex items-center justify-center shrink-0 shadow-2xs">
        <svg className="w-4 h-4 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z" />
          <circle cx="12" cy="11" r="2.2" fill="currentColor" />
        </svg>
      </div>
      <div className="flex flex-col text-left leading-tight shrink-0 whitespace-nowrap">
        <span className="font-extrabold tracking-tight text-[#0F3D57] text-sm sm:text-[15px] font-sans leading-none">
          TANTOWI
        </span>
        <span className="font-bold text-[9.5px] tracking-[0.18em] text-[#D97706] uppercase mt-0.5">
          TRAVEL
        </span>
      </div>
    </div>
  );
}

export function ApelCateringLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 shrink-0 whitespace-nowrap py-1 ${className}`}>
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center shrink-0 shadow-2xs">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 6.5c1.5-2 3.8-2.5 5-2-.2 1.8-1.4 3.2-3.3 3.5" stroke="#16A34A" strokeWidth={2} strokeLinecap="round" />
          <path d="M12 8c-3-1-6 1.5-6 5.5C6 17.5 8.5 21 10.5 21c.8 0 1.2-.4 1.5-.4s.7.4 1.5.4c2 0 4.5-3.5 4.5-7.5C18 9.5 15 7 12 8z" fill="#DC2626" />
        </svg>
      </div>
      <div className="flex flex-col text-left leading-tight shrink-0 whitespace-nowrap">
        <span className="font-extrabold tracking-tight text-[#166534] text-sm sm:text-[15px] font-sans leading-none">
          Apel Catering
        </span>
        <span className="font-semibold text-[9px] tracking-[0.14em] text-[#B91C1C] uppercase mt-0.5">
          Event &amp; Culinary
        </span>
      </div>
    </div>
  );
}

export function TbtKonstruksiLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap py-1 ${className}`}>
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#0F2744] flex items-center justify-center shrink-0 shadow-2xs">
        <svg className="w-4 h-4 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 4l9 6.5M5 9.5V20h14V9.5M9.5 20v-5.5h5V20" />
        </svg>
      </div>
      <div className="flex flex-col text-left leading-tight shrink-0 whitespace-nowrap">
        <span className="font-extrabold tracking-tight text-[#0F2744] text-sm sm:text-[15px] font-sans leading-none">
          TBT Konstruksi
        </span>
        <span className="font-semibold text-[8.5px] tracking-wider text-slate-500 uppercase mt-0.5">
          PT. Kamula Nusa Unggul
        </span>
      </div>
    </div>
  );
}

export function NewLifeDentalLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap py-1 ${className}`}>
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#111827] border border-[#D4AF37]/50 flex items-center justify-center shrink-0 shadow-2xs">
        <svg className="w-4 h-4 text-[#FBBF24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 4.5C5 4.5 4 7 4.5 10c.5 3 2 9.5 3.8 9.5 1.1 0 1.6-3.2 3.7-3.2s2.6 3.2 3.7 3.2c1.8 0 3.3-6.5 3.8-9.5.5-3-.5-5.5-3-5.5-1.5 0-2.8.8-4.5.8s-3-.8-4.5-.8z" />
        </svg>
      </div>
      <div className="flex flex-col text-left leading-tight shrink-0 whitespace-nowrap">
        <span className="font-extrabold tracking-tight text-slate-900 text-sm sm:text-[15px] font-sans leading-none">
          New Life
        </span>
        <span className="font-semibold text-[9px] tracking-[0.16em] text-[#B45309] uppercase mt-0.5">
          Dental Care
        </span>
      </div>
    </div>
  );
}

export const clientLogoBaseItems = [
  { key: "dompu", component: <DompuLogo /> },
  { key: "lawyer", component: <LawyerLogo /> },
  { key: "quick-topup", component: <QuickTopUpLogo /> },
  { key: "raevel", component: <RaevelLogo /> },
  { key: "platinum-world", component: <PlatinumWorldLogo /> },
  { key: "tantowi-travel", component: <TantowiTravelLogo /> },
  { key: "apel-catering", component: <ApelCateringLogo /> },
  { key: "tbt-konstruksi", component: <TbtKonstruksiLogo /> },
  { key: "new-life-dental", component: <NewLifeDentalLogo /> },
];

export interface ClientLogosProps {
  speed?: string;
  className?: string;
}

export default function ClientLogos({
  speed = "42s",
  className = "",
}: ClientLogosProps) {
  const { dict } = useLanguage();

  const logos = [
    ...clientLogoBaseItems.map((item) => ({ ...item, id: `${item.key}-1` })),
    ...clientLogoBaseItems.map((item) => ({ ...item, id: `${item.key}-2` })),
  ];

  return (
    <ScrollReveal
      distance={20}
      delay={0.08}
      className={`w-full ${className}`}
    >
      <section
        id="klien"
        aria-label="Logo Klien Idea.support"
        className="w-full py-4 sm:py-6 overflow-hidden"
      >
      <div className="flex items-center gap-0">

        {/* Label DIPERCAYA OLEH */}
        <div className="shrink-0 pl-4 sm:pl-8 lg:pl-16 pr-5 sm:pr-6 flex items-center">
          <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-[#0062E0] uppercase whitespace-nowrap">
            {dict.home.trustedBy}
          </span>
        </div>

        {/* Separator vertikal */}
        <div className="shrink-0 w-px h-8 bg-gray-300 mr-4 sm:mr-6" aria-hidden="true" />

        {/* Marquee wrapper with true alpha fade mask */}
        <div
          className="flex-1 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_32px,black_calc(100%-32px),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_32px,black_calc(100%-32px),transparent)]"
        >
          <div
            className="client-logo-marquee-container relative w-full overflow-hidden py-2 sm:py-3"
            style={{ "--client-logo-speed": speed } as React.CSSProperties}
          >
            <div className="client-logo-marquee flex items-center">
              {/* Track 1 */}
              <div className="flex items-center shrink-0 gap-0">
                {logos.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center shrink-0"
                  >
                    <div className="px-6 sm:px-8 flex items-center justify-center transition-transform duration-200 hover:scale-105">
                      {item.component}
                    </div>
                    <div className="w-px h-6 bg-gray-200 shrink-0" aria-hidden="true" />
                  </div>
                ))}
              </div>
              {/* Track 2 (duplicate for seamless loop) */}
              <div className="flex items-center shrink-0 gap-0" aria-hidden="true">
                {logos.map((item) => (
                  <div
                    key={`dup-${item.id}`}
                    className="flex items-center shrink-0"
                  >
                    <div className="px-6 sm:px-8 flex items-center justify-center transition-transform duration-200 hover:scale-105">
                      {item.component}
                    </div>
                    <div className="w-px h-6 bg-gray-200 shrink-0" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>
    </ScrollReveal>
  );
}
