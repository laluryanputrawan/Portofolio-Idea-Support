import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata("/portofolio");

export default function PortofolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
