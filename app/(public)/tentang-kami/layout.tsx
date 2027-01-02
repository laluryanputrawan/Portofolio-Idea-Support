import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata("/tentang-kami");

export default function TentangKamiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
