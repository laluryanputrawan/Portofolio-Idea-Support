"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WordReveal from "@/components/WordReveal";
import ScrollReveal from "@/components/ScrollReveal";
import { CardsReveal, MotionCard } from "@/components/CardsReveal";
import { useLanguage } from "@/lib/i18n/context";

export default function KebijakanPrivasiPage() {
  const { language } = useLanguage();

  const content =
    language === "en"
      ? {
          badge: "PRIVACY POLICY",
          titleBlue: "Privacy Policy",
          titleDark: "Idea.support",
          subtitle:
            "How Idea.support collects, uses, and protects your personal and business information when you consult or build digital products with us.",
          updatedAt: "Last updated: December 2026",
          sections: [
            {
              title: "1. Information We Collect",
              body: "When you fill out a consultation form, contact us via WhatsApp, or communicate with our team, we may collect your name, phone/WhatsApp number, email address, project requirements, and estimated budget range.",
            },
            {
              title: "2. How We Use Information",
              body: "Your information is used strictly to prepare technical recommendations, project timelines, cost estimates, and deliver web or mobile engineering services requested by you.",
            },
            {
              title: "3. Data Protection & Confidentiality",
              body: "We never sell, rent, or distribute your personal data or confidential project briefs to third parties. Project assets, source code, and credentials are managed securely and handed over fully upon completion.",
            },
            {
              title: "4. Cookies & Local Preferences",
              body: "This website only uses essential browser session storage to remember your selected display language (Indonesian or English) during your browsing session without invasive third-party ad tracking.",
            },
            {
              title: "5. Your Rights & Contact",
              body: "You may request access, correction, or deletion of any consultation data you have shared with us at any time by contacting our team directly via WhatsApp or the Contact page.",
            },
          ],
          ctaTitle: "Questions About Your Data Privacy?",
          ctaDesc: "Reach out directly to our team if you need NDA support or further clarification.",
          ctaBtn: "Contact Our Team",
        }
      : {
          badge: "KEBIJAKAN PRIVASI",
          titleBlue: "Kebijakan Privasi",
          titleDark: "Idea.support",
          subtitle:
            "Penjelasan mengenai bagaimana Idea.support mengumpulkan, menggunakan, dan menjaga keamanan informasi pribadi serta detail proyek Anda.",
          updatedAt: "Terakhir diperbarui: Desember 2026",
          sections: [
            {
              title: "1. Informasi yang Kami Kumpulkan",
              body: "Saat Anda mengisi formulir konsultasi, menghubungi kami melalui WhatsApp, atau berdiskusi dengan tim kami, kami dapat mengumpulkan nama lengkap, nomor WhatsApp/email, kebutuhan proyek, serta perkiraan anggaran Anda.",
            },
            {
              title: "2. Tujuan Penggunaan Data",
              body: "Seluruh informasi yang Anda berikan hanya digunakan untuk menyusun rekomendasi teknis, estimasi biaya dan waktu pengerjaan, serta komunikasi terkait pelaksanaan proyek website atau aplikasi Anda.",
            },
            {
              title: "3. Perlindungan & Kerahasiaan Data",
              body: "Kami tidak pernah menjual, menyewakan, atau membagikan data kontak maupun dokumen brief proyek Anda kepada pihak ketiga. Seluruh aset desain, source code, dan kredensial produksi diserahkan sepenuhnya kepada klien.",
            },
            {
              title: "4. Penyimpanan Lokal Browser",
              body: "Website ini hanya menggunakan penyimpanan sesi browser (sessionStorage) untuk mengingat preferensi bahasa tampilan (Indonesia atau Inggris) selama Anda menjelajah, tanpa pelacakan iklan pihak ketiga.",
            },
            {
              title: "5. Hak Pengguna & Kontak Privasi",
              body: "Anda berhak meminta pembaruan atau penghapusan informasi konsultasi yang pernah dikirimkan kapan saja dengan menghubungi tim Idea.support melalui halaman Kontak atau WhatsApp resmi kami.",
            },
          ],
          ctaTitle: "Ada Pertanyaan Terkait Privasi atau NDA?",
          ctaDesc: "Hubungi tim kami jika Anda membutuhkan perjanjian kerahasiaan (NDA) sebelum memulai proyek.",
          ctaBtn: "Hubungi Tim Kami",
        };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-transparent selection:bg-[#004CD3] selection:text-white">
      <Navbar />

      <main className="flex-1 pb-16 sm:pb-24 pt-8 sm:pt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
          {/* Header */}
          <section aria-label={content.badge} className="text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-[#38BDF8] font-bold text-lg leading-none">[</span>
              <span className="text-[#004CD3] font-bold text-xs sm:text-sm tracking-[0.2em] uppercase">
                {content.badge}
              </span>
              <span className="text-[#38BDF8] font-bold text-lg leading-none">]</span>
            </div>

            <WordReveal
              as="h1"
              className="text-3xl sm:text-4xl md:text-[46px] font-bold tracking-tight text-slate-900 leading-tight"
            >
              <span className="text-[#004CD3]">{content.titleBlue}</span>{" "}
              <span>{content.titleDark}</span>
            </WordReveal>

            <ScrollReveal delay={0.12} distance={14}>
              <p className="mt-4 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                {content.subtitle}
              </p>
              <p className="mt-2.5 text-xs font-medium text-slate-400">
                {content.updatedAt}
              </p>
            </ScrollReveal>
          </section>

          {/* Policy Cards */}
          <CardsReveal className="space-y-4" staggerDelay={0.07}>
            {content.sections.map((item, idx) => (
              <MotionCard
                key={idx}
                hoverY={-2}
                hoverScale={1}
                className="bg-white rounded-3xl border border-[#D0E3F8] p-6 sm:p-7 shadow-xs hover:border-[#004CD3]/40 hover:shadow-md transition-[border-color,box-shadow]"
              >
                <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-[14.5px] text-slate-600 leading-relaxed">
                  {item.body}
                </p>
              </MotionCard>
            ))}
          </CardsReveal>

          {/* CTA */}
          <ScrollReveal distance={18}>
            <section className="bg-white rounded-3xl border border-[#D0E3F8] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
              <div className="text-center sm:text-left">
                <h2 className="text-lg font-bold text-slate-900">{content.ctaTitle}</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">{content.ctaDesc}</p>
              </div>
              <Link
                href="/kontak"
                className="shrink-0 inline-flex items-center px-6 py-3 rounded-full bg-[#004CD3] hover:bg-[#003B86] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
              >
                {content.ctaBtn}
              </Link>
            </section>
          </ScrollReveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
