import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Idea.support — Membantu Bisnis Membangun Produk Digital",
  description:
    "Kami adalah tim yang mengerjakan pembuatan web, aplikasi mobile, dan produk digital untuk bisnis dan sekolah. Prosesnya jelas dari brief sampai rilis, dengan hasil yang rapi dan siap dipakai.",
  keywords: [
    "Idea.support",
    "Produk Digital",
    "Web Development",
    "Aplikasi Mobile",
    "Software House",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        url: "/web-app-manifest-192x192.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "512x512",
        url: "/web-app-manifest-512x512.png",
      },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} h-full antialiased font-sans`}
    >
      <body
        className="min-h-screen flex flex-col text-[#1e293b] font-sans"
        style={{
          backgroundColor: '#DAE5F6',
          backgroundImage: 'linear-gradient(rgba(100,140,210,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(100,140,210,0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
