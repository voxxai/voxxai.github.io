import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "../index.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "voxxai — Software Engineer & Twitch Streamer",
    template: "%s | voxxai",
  },
  description:
    "Portfolio of Gilian (voxxai), a software engineer and Twitch streamer.",
  keywords: [
    "voxxai",
    "Full-Stack Developer",
    "React Developer",
    "TypeScript",
    "Web Development",
    "Frontend Engineer",
    "Portfolio",
    "Voxxai",
    "VOX",
    "Castle",
  ],
  authors: [{ name: "voxxai" }],
  creator: "voxxai",
  openGraph: {
    title: "voxxai — Software Engineer & Twitch Streamer",
    description: "Gilian builds software and streams as Voxxai.",
    type: "website",
    locale: "en_US",
    siteName: "voxxai Portfolio",
  },
  twitter: {
    card: "summary",
    title: "voxxai — Software Engineer & Twitch Streamer",
    description: "Gilian builds software and streams as Voxxai.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-64.png", sizes: "64x64", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  metadataBase: new URL("https://voxxai.dev"),
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0d" },
    { media: "(prefers-color-scheme: light)", color: "#0a0a0d" },
  ],
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
