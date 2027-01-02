import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata("/klien-kami");

export default function KlienKamiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
