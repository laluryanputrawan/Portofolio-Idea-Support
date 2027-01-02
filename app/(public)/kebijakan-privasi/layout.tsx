import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata("/kebijakan-privasi");

export default function KebijakanPrivasiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
