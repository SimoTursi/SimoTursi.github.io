import type { Viewport } from "next";
import { Shell } from "@/components/shell";
import { siteMetadata } from "@/lib/metadata";
import "@/app/globals.css";

export const metadata = siteMetadata("it");
export const viewport: Viewport = { themeColor: "#f6f5f1" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="it">{children}</Shell>;
}
