import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata("/layanan");

export default function LayananLayout({ children }: { children: React.ReactNode }) {
  return children;
}
