import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata("/tim");

export default function TimLayout({ children }: { children: React.ReactNode }) {
  return children;
}
