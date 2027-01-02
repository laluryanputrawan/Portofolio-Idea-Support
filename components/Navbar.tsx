"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import IdeaSupportLogo from "./IdeaSupportLogo";
import ContactModal from "./ContactModal";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/context";

export interface NavbarProps {
  activePage?: "Beranda" | "Layanan" | "Portofolio" | "Klien Kami" | "Tentang Kami" | "Tim" | "Kontak";
}

export default function Navbar({ activePage }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const pathname = usePathname();
  const { dict } = useLanguage();

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isCompact = isScrolled && !isHovered && !contactModalOpen;

  const navItems = [
    { key: "home", label: dict.nav.home, href: "/" },
    { key: "services", label: dict.nav.services, href: "/layanan" },
    { key: "portfolio", label: dict.nav.portfolio, href: "/portofolio" },
    { key: "about", label: dict.nav.about, href: "/tentang-kami" },
    { key: "contact", label: dict.nav.contact, href: "/kontak" },
  ];

  const renderMobileIcon = (key: string, isActive: boolean) => {
    const strokeWidth = isActive ? 2.1 : 1.75;
    switch (key) {
      case "home":
        return (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
        );
      case "services":
        return (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
          </svg>
        );
      case "portfolio":
        return (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
          </svg>
        );
      case "about":
        return (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
          </svg>
        );
      case "contact":
      default:
        return (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
          </svg>
        );
    }
  };

  // Determine which nav item is currently active
  const getIsActive = (item: { key: string; href: string }) => {
    if (activePage) {
      const activeMap: Record<string, string> = {
        Beranda: "/",
        Layanan: "/layanan",
        Portofolio: "/portofolio",
        "Klien Kami": "/klien-kami",
        "Tentang Kami": "/tentang-kami",
        Tim: "/tim",
        Kontak: "/kontak",
      };
      if (activeMap[activePage] === item.href) return true;
    }
    if (!pathname) return false;
    if (item.href === "/" && pathname === "/") return true;
    if (item.href === "/layanan" && pathname.startsWith("/layanan")) return true;
    if (item.href === "/portofolio" && pathname.startsWith("/portofolio")) return true;
    if (item.href === "/tentang-kami" && pathname.startsWith("/tentang-kami")) return true;
    if (item.href === "/kontak" && pathname.startsWith("/kontak")) return true;
    return false;
  };

  return (
    <>
      <header
        className={`hidden md:block w-full pt-4 md:pt-0 px-4 sm:px-6 min-[1340px]:px-0 max-w-[1298px] mx-auto relative md:fixed md:inset-x-0 z-40 transition-all duration-300 md:pointer-events-none ${
          isScrolled ? "md:top-4" : "md:top-5"
        }`}
      >
        <div className="w-full flex justify-center">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`pointer-events-auto w-full flex items-center gap-3 sm:gap-3.5 md:gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isCompact ? "lg:max-w-[236px] lg:gap-0" : "lg:max-w-[1298px]"
            }`}
          >
            <nav
              aria-label={dict.aria.mainNav}
              className={`flex-1 min-w-0 rounded-full px-3.5 sm:px-6 flex items-center border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isCompact ? "justify-between lg:justify-center" : "justify-between"
              } ${
                isScrolled
                  ? "h-[64px] sm:h-[72px] md:h-[64px] bg-white/80 md:bg-white/70 backdrop-blur-xl md:backdrop-blur-2xl border-white/80 md:border-white/90 ring-1 ring-[#004CD3]/10 md:ring-[#004CD3]/12 shadow-[0_12px_32px_-8px_rgba(0,60,160,0.16),0_2px_6px_-1px_rgba(0,60,160,0.06)] md:shadow-[0_20px_48px_-10px_rgba(0,60,160,0.26),0_4px_12px_-2px_rgba(0,60,160,0.08)]"
                  : "h-[64px] sm:h-[72px] bg-white/80 backdrop-blur-xl border-white/80 ring-1 ring-[#004CD3]/10 shadow-[0_12px_32px_-8px_rgba(0,60,160,0.16),0_2px_6px_-1px_rgba(0,60,160,0.06)]"
              }`}
            >
              {/* Brand Logo */}
              <Link
                href="/"
                className="flex items-center gap-2 shrink-0 hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004CD3]/60 rounded-full"
                aria-label="Idea.support"
              >
                <IdeaSupportLogo variant="primary" size="md" />
              </Link>

              {/* Desktop Navigation Links */}
              <div
                className={`hidden lg:flex items-center gap-1 whitespace-nowrap transition-all duration-300 ${
                  isCompact
                    ? "lg:max-w-0 lg:opacity-0 lg:overflow-hidden lg:pointer-events-none"
                    : "lg:max-w-[700px] lg:opacity-100"
                }`}
              >
                {navItems.map((item) => {
                  const isActive = getIsActive(item);
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      className={`text-[15px] transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004CD3]/60 rounded-full px-4 py-2 ${
                        isActive
                          ? "bg-[#004CD3] text-white font-semibold shadow-xs"
                          : "text-gray-600 hover:text-[#004CD3] hover:bg-blue-50/60 font-medium"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* CTA Button + Mobile Menu */}
              <div
                className={`flex items-center shrink-0 transition-all duration-300 ${
                  isCompact
                    ? "lg:max-w-0 lg:opacity-0 lg:overflow-hidden lg:pointer-events-none lg:gap-0"
                    : "gap-3 lg:max-w-[260px] lg:opacity-100"
                }`}
              >
                {/* Hubungi Kami - Desktop */}
                <button
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className="hidden lg:inline-flex items-center px-5 py-2.5 bg-[#004CD3] hover:bg-[#003BAA] text-white text-[15px] font-semibold rounded-full transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004CD3]/60 shadow-sm cursor-pointer whitespace-nowrap"
                >
                  {dict.nav.contactUs}
                </button>

                {/* Tablet Menu Button (mobile uses Bottom Navigation Bar) */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="hidden md:flex lg:hidden text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004CD3]"
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-menu"
                  aria-label={mobileMenuOpen ? dict.aria.closeMenu : dict.aria.openMenu}
                >
                  {mobileMenuOpen ? (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                  )}
                </button>
              </div>
            </nav>

            {/* Standalone Language Switcher (Pill outside Navbar Container) */}
            <div
              className={`shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isCompact
                  ? "lg:max-w-0 lg:opacity-0 lg:scale-90 lg:overflow-hidden lg:pointer-events-none"
                  : "lg:max-w-[140px] lg:opacity-100 lg:scale-100"
              }`}
            >
              <LanguageSwitcher isScrolled={isScrolled} />
            </div>
          </div>
        </div>

      {/* Tablet Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="hidden md:block lg:hidden pointer-events-auto absolute top-full left-4 right-4 mt-3 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 transition-all duration-200 ease-out"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = getIsActive(item);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl font-medium text-base transition-colors ${
                      isActive
                        ? "bg-[#004CD3] text-white font-semibold shadow-xs"
                        : "text-gray-600 hover:bg-blue-50/60 hover:text-[#004CD3]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2 border-t border-gray-100 mt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactModalOpen(true);
                }}
                className="w-full block px-4 py-2.5 rounded-xl font-semibold text-base text-white bg-[#004CD3] hover:bg-[#003BAA] text-center transition-colors cursor-pointer"
              >
                {dict.nav.contactUs}
              </button>
            </li>
          </ul>
        </div>
      )}

      </header>

      {/* Mobile Top Row (< 768px): Centered non-interactive floating glass logo + standalone language toggle */}
      <div className="md:hidden fixed inset-x-0 top-[calc(0.75rem+env(safe-area-inset-top))] z-30 px-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2 pointer-events-none">
        <div aria-hidden="true" />
        <div
          aria-hidden="true"
          className="inline-flex items-center justify-center h-[52px] px-5 rounded-full bg-white/65 backdrop-blur-xl backdrop-saturate-150 border border-white/75 ring-1 ring-[#004CD3]/10 shadow-[0_14px_36px_-10px_rgba(0,60,160,0.22),0_4px_12px_-2px_rgba(0,60,160,0.08)] select-none"
        >
          <IdeaSupportLogo variant="primary" size="md" />
        </div>
        <div className="justify-self-end pointer-events-auto">
          <LanguageSwitcher compact />
        </div>
      </div>

      {/* Spacers for fixed floating headers */}
      <div className="md:hidden h-[calc(4.5rem+env(safe-area-inset-top))] shrink-0" aria-hidden="true" />
      <div className="hidden md:block h-[92px] shrink-0" aria-hidden="true" />

      {/* Mobile Bottom Navigation Bar (< 768px): icon-only, label appears beside icon when clicked/active */}
      <nav
        aria-label={dict.aria.mobileNav}
        className="md:hidden fixed bottom-0 inset-x-0 z-40 w-full bg-gradient-to-r from-[#07142B]/95 via-[#0C2148]/95 to-[#07142B]/95 backdrop-blur-2xl border-t border-[#60A5FA]/25 shadow-[0_-12px_36px_-8px_rgba(0,76,211,0.38)] pb-[env(safe-area-inset-bottom)]"
      >
        <LayoutGroup id="mobile-bottom-nav">
          <ul className="w-full max-w-md mx-auto flex items-center justify-around gap-1 px-2.5 sm:px-4 py-2">
            {navItems.map((item) => {
              const isActive = pendingHref ? pendingHref === item.href : getIsActive(item);
              return (
                <li key={item.key} className="shrink-0">
                  <Link
                    href={item.href}
                    onClick={() => {
                      if (!isActive) setPendingHref(item.href);
                    }}
                    aria-label={item.label}
                    aria-current={isActive ? "page" : undefined}
                    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-full"
                  >
                    <motion.div
                      layout
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className={`relative flex items-center justify-center rounded-full transition-colors duration-200 ${
                        isActive
                          ? "px-3.5 py-2 gap-1.5 text-white"
                          : "w-11 h-10 text-[#94B3D8] hover:text-white hover:bg-white/8"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="mobile-bottom-nav-pill"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#0052D4] via-[#0070F3] to-[#25A4FF] ring-1 ring-white/25 shadow-[0_6px_22px_-3px_rgba(37,164,255,0.68)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 shrink-0">
                        {renderMobileIcon(item.key, isActive)}
                      </span>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.span
                            key="label"
                            initial={{ opacity: 0, width: 0, x: -4 }}
                            animate={{ opacity: 1, width: "auto", x: 0 }}
                            exit={{ opacity: 0, width: 0, x: -4 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="relative z-10 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-tight leading-none"
                          >
                            {item.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>
      </nav>

      {/* Popup Modal Konsultasi Gratis */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        serviceTitle={dict.contactModal.freeBadge}
        category={dict.contactModal.freeBadge}
      />
    </>
  );
}
