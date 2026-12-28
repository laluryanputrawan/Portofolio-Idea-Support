"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n/context";

const WA_NUMBER = "6285111247285";

export default function FloatingChat() {
  const { language } = useLanguage();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const isContactPage = pathname?.startsWith("/kontak");

  useEffect(() => {
    if (isContactPage) {
      setIsOpen(false);
    }
  }, [isContactPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (isContactPage) return null;

  const copy =
    language === "en"
      ? {
          btnLabel: "Chat Idea.support",
          subtitle: "Online · Fast WhatsApp response",
          greeting:
            "Hi! Planning to build a website or digital product? Send us a quick message and continue directly on WhatsApp.",
          quickTopics: [
            "Ask about Website Packages",
            "Consult Web App / SaaS",
            "Request Custom Quote",
          ],
          placeholder: "Write your message...",
          sendBtn: "Chat via WhatsApp",
          closeLabel: "Close chat",
        }
      : {
          btnLabel: "Chat Idea.support",
          subtitle: "Online · Respon cepat via WhatsApp",
          greeting:
            "Halo! Ada rencana buat website atau produk digital? Tulis pesan singkat Anda dan lanjutkan langsung di WhatsApp tim kami.",
          quickTopics: [
            "Tanya Paket Website",
            "Konsultasi Web App / SaaS",
            "Minta Penawaran Custom",
          ],
          placeholder: "Tulis pesan singkat Anda...",
          sendBtn: "Kirim ke WhatsApp",
          closeLabel: "Tutup chat",
        };

  const openWhatsApp = (textToSend: string) => {
    const finalText =
      textToSend.trim() ||
      (language === "en"
        ? "Hi Idea.support, I would like to discuss a website/digital project."
        : "Halo Idea.support, saya ingin konsultasi mengenai pembuatan website/produk digital.");
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(finalText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(message);
    setMessage("");
    setIsOpen(false);
  };

  return (
    <>
      {/* Quick Chat Popover */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={copy.btnLabel}
          className="hidden md:block fixed z-40 right-6 bottom-[5.25rem] w-[350px] bg-white rounded-3xl border border-[#D0E3F8] shadow-[0_24px_60px_-12px_rgba(0,45,115,0.28)] overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#004CD3] to-[#0062E0] px-5 py-4 text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0 p-1.5">
                <img
                  src="/idea-support-mark.png"
                  alt="Idea.support"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="font-bold text-sm leading-tight truncate">
                  Idea.support
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-blue-100 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="truncate">{copy.subtitle}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={copy.closeLabel}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3.5 bg-[#F8FBFF]">
            <div className="bg-white rounded-2xl rounded-tl-sm border border-[#E1EEFC] p-3.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed shadow-2xs">
              {copy.greeting}
            </div>

            {/* Quick Topic Pills */}
            <div className="flex flex-wrap gap-1.5">
              {copy.quickTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setMessage(topic)}
                  className="text-[11px] font-medium text-[#004CD3] bg-[#EDF5FE] hover:bg-[#D0E3F8] border border-[#CBDFF5] px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  {topic}
                </button>
              ))}
            </div>

            {/* Message Input Form */}
            <form onSubmit={handleSubmit} className="space-y-2.5 pt-1">
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={copy.placeholder}
                className="w-full rounded-2xl border border-[#D0E3F8] bg-white px-3.5 py-2.5 text-xs sm:text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0062E0]/30 focus:border-[#0062E0] resize-none"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0062E0] to-[#004CD3] hover:from-[#0055C4] hover:to-[#003B86] text-white font-semibold text-xs sm:text-[13px] py-2.5 px-4 rounded-full shadow-md shadow-blue-600/20 transition-all cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>{copy.sendBtn}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating "Chat Idea.support" Pill Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={copy.btnLabel}
        className="hidden md:inline-flex fixed z-40 right-6 bottom-6 items-center gap-2.5 px-5 py-3 rounded-full bg-[#0B1221]/95 backdrop-blur-xl text-white border border-[#3B82F6]/60 hover:border-[#60A5FA] shadow-[0_12px_32px_-6px_rgba(0,60,160,0.45)] hover:shadow-[0_16px_38px_-6px_rgba(0,98,224,0.6)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
      >
        <svg
          className="w-5 h-5 text-[#60A5FA] shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z"
          />
        </svg>
        <span className="text-xs sm:text-sm font-semibold tracking-tight whitespace-nowrap">
          {copy.btnLabel}
        </span>
      </button>
    </>
  );
}
