import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Castle Dashboard Preview",
  description: "Interactive preview of the Voxxai Castle command dashboard. Mock data only.",
  robots: { index: false, follow: false },
};

export default function DashboardPreviewLayout({ children }: { children: ReactNode }) {
  return children;
}
