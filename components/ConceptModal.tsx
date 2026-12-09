"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/context";

export interface ConceptModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  category: string;
  description: string;
  features?: string[];
  techStack?: string[];
  image?: string;
  onConsult?: () => void;
}

type SheetSnap = "peek" | "medium" | "expanded";

const DRAWER_TRANSITION_MS = 320;
const SNAP_VH: Record<SheetSnap, number> = {
  peek: 30,
  medium: 65,
  expanded: 92,
};

const NEXT_SNAP: Record<SheetSnap, SheetSnap> = {
  peek: "medium",
  medium: "expanded",
  expanded: "peek",
};

export default function ConceptModal({
  isOpen,
  onClose,
  title,
  category,
  description,
  features = [
    "Tampilan Modern & Responsif",
    "Optimasi Performa Tinggi",
    "Struktur Navigasi Intuitif",
  ],
  techStack = ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  image,
  onConsult,
}: ConceptModalProps) {
  const { dict } = useLanguage();
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );

  // Mobile Bottom Sheet state
  const [snap, setSnap] = useState<SheetSnap>("medium");
  const [dragHeightPx, setDragHeightPx] = useState<number | null>(null);
  const [isActivelyDragging, setIsActivelyDragging] = useState(false);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    startY: number;
    startHeight: number;
    startTime: number;
    moved: boolean;
    fromHandle: boolean;
  } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setSnap("medium");
      setDragHeightPx(null);
      setIsActivelyDragging(false);
      setShouldRender(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsVisible(true));
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setIsVisible(false);
      const timer = setTimeout(() => {
        setShouldRender(false);
        setDragHeightPx(null);
      }, DRAWER_TRANSITION_MS);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!shouldRender) return null;

  const localizedCategory = dict.portfolio.categories[category] || category;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("[data-no-drag='true']")) return;

    const currentHeight =
      sheetRef.current?.getBoundingClientRect().height ||
      window.innerHeight * (SNAP_VH[snap] / 100);

    dragRef.current = {
      startY: e.clientY,
      startHeight: currentHeight,
      startTime: performance.now(),
      moved: false,
      fromHandle: Boolean(target.closest("[data-handle-tap='true']")),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsActivelyDragging(true);
    setDragHeightPx(currentHeight);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const deltaY = e.clientY - dragRef.current.startY;
    if (Math.abs(deltaY) > 6) {
      dragRef.current.moved = true;
    }
    const maxPx = window.innerHeight * 0.95;
    const nextHeight = Math.max(0, Math.min(maxPx, dragRef.current.startHeight - deltaY));
    setDragHeightPx(nextHeight);
  };

  const finishDrag = (clientY: number) => {
    if (!dragRef.current) return;
    const { startY, startHeight, startTime, moved, fromHandle } = dragRef.current;
    dragRef.current = null;
    setIsActivelyDragging(false);

    if (!moved) {
      setDragHeightPx(null);
      if (fromHandle) {
        setSnap((prev) => NEXT_SNAP[prev]);
      }
      return;
    }

    const deltaY = clientY - startY;
    const elapsed = Math.max(1, performance.now() - startTime);
    const velocityY = deltaY / elapsed; // > 0 down, < 0 up
    const finalHeight = Math.max(0, Math.min(window.innerHeight * 0.95, startHeight - deltaY));
    const finalPct = (finalHeight / window.innerHeight) * 100;

    // Fast or clear swipe up
    if (velocityY < -0.35 || deltaY < -55) {
      setDragHeightPx(null);
      if (snap === "peek") {
        setSnap(finalPct > 78 ? "expanded" : "medium");
      } else {
        setSnap("expanded");
      }
      return;
    }

    // Fast or clear swipe down
    if (velocityY > 0.35 || deltaY > 55) {
      if (snap === "expanded") {
        setDragHeightPx(null);
        setSnap(finalPct < 45 ? "peek" : "medium");
      } else if (snap === "medium") {
        if (finalPct < 18) {
          setDragHeightPx(finalHeight);
          onClose();
        } else {
          setDragHeightPx(null);
          setSnap("peek");
        }
      } else {
        setDragHeightPx(finalHeight);
        onClose();
      }
      return;
    }

    // Gentle drag: snap to nearest point or close if dragged very low
    if (finalPct < 18) {
      setDragHeightPx(finalHeight);
      onClose();
      return;
    }

    setDragHeightPx(null);
    const candidates: SheetSnap[] = ["peek", "medium", "expanded"];
    let closest: SheetSnap = "medium";
    let minDiff = Infinity;
    for (const candidate of candidates) {
      const diff = Math.abs(SNAP_VH[candidate] - finalPct);
      if (diff < minDiff) {
        minDiff = diff;
        closest = candidate;
      }
    }
    setSnap(closest);
  };

  const renderDetailBody = (compact = false) => (
    <div className={compact ? "space-y-5" : "space-y-6"}>
      {/* Title & Description */}
      <div>
        {!compact && (
          <h3
            id="concept-modal-title"
            className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug tracking-tight mb-2.5"
          >
            {title}
          </h3>
        )}
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
      </div>

      {/* Framed Preview Stage */}
      <div className="rounded-2xl border border-[#D0E3F8] bg-gradient-to-br from-[#EDF5FE] via-[#F7FAFF] to-[#E2EEFD] p-3 sm:p-4 shadow-inner">
        {/* Subtle Browser/Window Bar */}
        <div className="flex items-center justify-between px-2 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[11px] font-medium text-[#004CD3]/70 bg-white/80 px-2.5 py-0.5 rounded-full border border-[#D0E3F8]">
            {localizedCategory}
          </span>
        </div>

        <div className="rounded-xl overflow-hidden bg-white border border-[#D0E3F8]/80 shadow-sm flex items-center justify-center min-h-[180px] sm:min-h-[210px]">
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-auto max-h-[340px] object-contain transition-transform duration-500 hover:scale-[1.02]"
            />
          ) : (
            <div className="p-8 text-center">
              <span className="font-bold text-slate-700">{title}</span>
            </div>
          )}
        </div>
      </div>

      {/* Feature Cards */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1 h-4 rounded-full bg-[#0062E0]" />
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            {dict.conceptModal.keyFeatures}
          </h4>
        </div>
        <ul className="grid grid-cols-1 gap-2.5">
          {features.map((feature, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 p-3 rounded-2xl bg-[#F8FBFF] border border-[#E1EEFC] hover:border-[#99C7F7] transition-colors"
            >
              <span className="w-5 h-5 rounded-full bg-[#0062E0]/10 text-[#0062E0] flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed font-medium">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1 h-4 rounded-full bg-[#0062E0]" />
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            {dict.conceptModal.techStack}
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 bg-white border border-[#D0E3F8] text-slate-700 text-xs px-3 py-1.5 rounded-full font-medium shadow-2xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#66A9F2]" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  const renderActionFooter = (mobileSafeArea = false) => (
    <div
      className={`px-5 sm:px-7 border-t border-[#E8F1FC] bg-white/95 backdrop-blur-md shrink-0 flex items-center gap-3 ${
        mobileSafeArea
          ? "pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))]"
          : "py-4"
      }`}
    >
      <button
        type="button"
        onClick={() => {
          onClose();
          if (onConsult) onConsult();
        }}
        className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0062E0] to-[#004CD3] hover:from-[#0055C4] hover:to-[#003B86] text-white py-3 px-5 rounded-full font-semibold text-sm transition-all duration-200 shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 cursor-pointer"
      >
        <span>{dict.conceptModal.consultConcept}</span>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={onClose}
        className="px-5 py-3 rounded-full border border-[#D0E3F8] text-slate-600 hover:text-slate-900 hover:bg-[#EDF5FE]/60 font-semibold text-sm transition-colors cursor-pointer"
      >
        {dict.conceptModal.close}
      </button>
    </div>
  );

  // Mobile (< 768px): Draggable Bottom Sheet
  if (isMobile) {
    const sheetStyle: React.CSSProperties = {
      height: dragHeightPx !== null ? `${dragHeightPx}px` : `${SNAP_VH[snap]}dvh`,
    };

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="concept-modal-title"
        className={`fixed inset-0 z-50 flex items-end ${
          isVisible ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={onClose}
          className={`fixed inset-0 bg-slate-950/45 backdrop-blur-xs transition-opacity duration-300 ease-out ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Bottom Sheet Panel */}
        <div
          ref={sheetRef}
          style={sheetStyle}
          onClick={(e) => e.stopPropagation()}
          className={`relative z-10 flex flex-col w-full max-h-[95dvh] bg-white rounded-t-[24px] border-t border-[#D0E3F8] shadow-[0_-18px_50px_-12px_rgba(15,23,42,0.3)] overflow-hidden ${
            isActivelyDragging
              ? "transition-none"
              : "transition-[height,transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          } ${isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
        >
          {/* Draggable Handle & Header Zone */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={(e) => finishDrag(e.clientY)}
            onPointerCancel={(e) => finishDrag(e.clientY)}
            className="touch-none select-none shrink-0 bg-white border-b border-[#E8F1FC] cursor-grab active:cursor-grabbing"
          >
            {/* Gray Drag Handle */}
            <div
              data-handle-tap="true"
              role="button"
              tabIndex={0}
              aria-label="Geser atau ketuk untuk mengubah ukuran panel"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSnap((prev) => NEXT_SNAP[prev]);
                }
              }}
              className="w-full flex flex-col items-center pt-2.5 pb-2 focus:outline-none"
            >
              <span className="w-11 h-1.5 rounded-full bg-slate-300" />
            </div>

            {/* Sheet Header */}
            <div className="flex items-start justify-between gap-3 px-5 pb-3.5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-semibold text-[#004CD3] bg-[#EDF5FE] px-2.5 py-0.5 rounded-full border border-[#CBDFF5] inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0062E0]" />
                    {localizedCategory}
                  </span>
                </div>
                <h3
                  id="concept-modal-title"
                  className="text-base font-bold text-slate-900 leading-snug line-clamp-2"
                >
                  {title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 pt-0.5" data-no-drag="true">
                <button
                  type="button"
                  onClick={() =>
                    setSnap((prev) => (prev === "expanded" ? "medium" : "expanded"))
                  }
                  className="w-8 h-8 rounded-full border border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={snap === "expanded" ? "Perkecil panel" : "Perluas panel"}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    {snap === "expanded" ? (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                    )}
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full border border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={dict.conceptModal.close}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Scrollable Detail Content */}
          <div className="flex-1 overflow-y-auto overscroll-contain touch-pan-y px-5 py-4">
            {renderDetailBody(true)}
          </div>

          {/* Sticky Bottom Action Footer with Safe Area */}
          {renderActionFooter(true)}
        </div>
      </div>
    );
  }

  // Desktop (>= 768px): Existing Right Slide-Over Drawer
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="concept-modal-title"
      className={`fixed inset-0 z-50 flex justify-end sm:p-3 md:p-4 ${
        isVisible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-950/45 backdrop-blur-xs transition-opacity duration-300 ease-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Right Slide-Over Panel */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative z-10 flex flex-col w-full sm:max-w-[540px] md:max-w-[580px] h-full bg-white sm:rounded-3xl shadow-[0_24px_64px_-12px_rgba(0,45,115,0.28)] border-l sm:border border-[#D0E3F8] overflow-hidden transform transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-gradient-to-r from-[#0062E0] via-[#3B82F6] to-[#66A9F2] shrink-0" />

        {/* Sticky Header */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[#E8F1FC] bg-white/95 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xs font-semibold text-[#004CD3] bg-[#EDF5FE] px-3.5 py-1 rounded-full border border-[#CBDFF5] inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0062E0]" />
              {localizedCategory}
            </span>
            <span className="text-[11px] text-slate-400 font-medium tracking-wide uppercase">
              {dict.conceptModal.conceptPreview}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 hover:bg-[#EDF5FE] border border-transparent hover:border-[#D0E3F8] p-2 rounded-full transition-all duration-200 cursor-pointer shrink-0"
            aria-label={dict.conceptModal.close}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6">
          {renderDetailBody(false)}
        </div>

        {/* Sticky Bottom Action Footer */}
        {renderActionFooter(false)}
      </div>
    </div>
  );
}
