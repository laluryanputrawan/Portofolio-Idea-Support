import type { Metadata } from "next";
import type { Language } from "./i18n/types";

export interface RouteSeoEntry {
  title: string;
  description: string;
}

export const SITE_URL = "https://ideasup.tech";
export const OG_IMAGE_URL = `${SITE_URL}/web-app-manifest-512x512.png`;

const DEFAULT_ENTRY: Record<Language, RouteSeoEntry> = {
  id: {
    title: "idea.support | Web Agency & Solusi Digital untuk UMKM & Bisnis",
    description:
      "Jasa pembuatan website profesional untuk UMKM dan bisnis. Desain eksklusif, performa tinggi, SEO-ready, dan responsif.",
  },
  en: {
    title: "idea.support | Web Agency & Digital Solutions for SMEs & Businesses",
    description:
      "Professional website development services for SMEs and growing businesses. Exclusive design, high performance, SEO-ready, and responsive.",
  },
};

export const ROUTE_SEO: Record<string, Record<Language, RouteSeoEntry>> = {
  "/": DEFAULT_ENTRY,
  "/layanan": {
    id: {
      title: "Layanan & Paket Harga Website | idea.support",
      description:
        "Pilihan paket pembuatan website profesional mulai dari Landing Page hingga Company Profile & Website Custom dengan transparansi harga dan fitur lengkap.",
    },
    en: {
      title: "Website Services & Pricing Packages | idea.support",
      description:
        "Professional website development packages from Landing Pages to Company Profiles and Custom Websites with transparent pricing and full features.",
    },
  },
  "/portofolio": {
    id: {
      title: "Portofolio Karya Website & Aplikasi | idea.support",
      description:
        "Eksplorasi portofolio website perusahaan, layanan profesional, otomotif, klinik, hingga sistem bisnis yang telah kami bangun untuk klien di Indonesia.",
    },
    en: {
      title: "Website & Application Portfolio | idea.support",
      description:
        "Explore our portfolio of company websites, professional services, automotive, clinic, and business systems built for clients across Indonesia.",
    },
  },
  "/tentang-kami": {
    id: {
      title: "Tentang Kami | idea.support",
      description:
        "Kenali tim web engineer dan desainer di balik idea.support yang berfokus menghadirkan solusi digital modern, cepat, dan terukur untuk bisnis Anda.",
    },
    en: {
      title: "About Us | idea.support",
      description:
        "Meet the web engineers and designers behind idea.support focused on delivering modern, fast, and measurable digital solutions for your business.",
    },
  },
  "/kontak": {
    id: {
      title: "Hubungi Kami & Konsultasi Gratis | idea.support",
      description:
        "Konsultasikan kebutuhan website dan transformasi digital bisnis Anda bersama tim idea.support melalui formulir atau WhatsApp resmi kami.",
    },
    en: {
      title: "Contact Us & Free Consultation | idea.support",
      description:
        "Discuss your website and business digital transformation needs with the idea.support team via our contact form or official WhatsApp.",
    },
  },
  "/tim": {
    id: {
      title: "Tim Kami | idea.support",
      description:
        "Profil lengkap tim developer, desainer, dan engineer di idea.support yang siap membangun platform digital bisnis Anda.",
    },
    en: {
      title: "Our Team | idea.support",
      description:
        "Meet the dedicated developers, designers, and engineers at idea.support ready to build your business digital platform.",
    },
  },
  "/klien-kami": {
    id: {
      title: "Klien & Mitra Kami | idea.support",
      description:
        "Daftar klien dan institusi yang telah mempercayakan pembangunan website dan solusi digital mereka kepada idea.support.",
    },
    en: {
      title: "Our Clients & Partners | idea.support",
      description:
        "Discover the clients and organizations that trust idea.support to build their websites and digital solutions.",
    },
  },
  "/kebijakan-privasi": {
    id: {
      title: "Kebijakan Privasi | idea.support",
      description:
        "Kebijakan privasi resmi idea.support mengenai pengumpulan, penggunaan, keamanan, dan perlindungan data pribadi pengunjung serta klien.",
    },
    en: {
      title: "Privacy Policy | idea.support",
      description:
        "Official idea.support privacy policy covering how visitor and client data is collected, used, secured, and protected.",
    },
  },
};

export function normalizePathname(pathname: string | null | undefined): string {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function getRouteSeo(pathname: string | null | undefined, lang: Language): RouteSeoEntry {
  const key = normalizePathname(pathname);
  const entry = ROUTE_SEO[key] ?? DEFAULT_ENTRY;
  return entry[lang] ?? entry.id;
}

export function buildRouteMetadata(pathname: string): Metadata {
  const seo = getRouteSeo(pathname, "id");
  const normalized = normalizePathname(pathname);
  const url = normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title,
    description: seo.description,
    openGraph: {
      type: "website",
      locale: "id_ID",
      url,
      siteName: "idea.support",
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: OG_IMAGE_URL,
          width: 512,
          height: 512,
          alt: "idea.support — Digital Product Studio & Web Agency",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [OG_IMAGE_URL],
    },
  };
}
