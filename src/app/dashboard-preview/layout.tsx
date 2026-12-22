import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dashboard",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dashboard-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Castle Dashboard Preview",
  description: "Interactive preview of the Voxxai Castle command dashboard. Mock data only.",
  robots: { index: false, follow: false },
};

export default function DashboardPreviewLayout({ children }: { children: ReactNode }) {
  return <div className={`${jakarta.variable} ${mono.variable}`}>{children}</div>;
}
