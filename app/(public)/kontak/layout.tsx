import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata("/kontak");

export default function KontakLayout({ children }: { children: React.ReactNode }) {
  return children;
}
