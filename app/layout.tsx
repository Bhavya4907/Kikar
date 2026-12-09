import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-var",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora-var",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://kikar-git-main-bhavya4907s-projects.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kikar AI — Discord-Style AI Servers, Digital Replicas & Live Radar",
    template: "%s | Kikar AI",
  },
  description:
    "Hang out in AI-native Discord servers, match with live strangers on Kikar Radar, summon custom @bots in any chat, and let your Digital Twin reply when you're offline.",
  keywords: [
    "Kikar AI",
    "AI Discord",
    "Digital Replica",
    "AI Personas",
    "Kikar Radar",
    "Multiplayer AI Chat",
    "WebRTC Voice",
  ],
  applicationName: "Kikar AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Kikar AI",
    title: "Kikar AI — Where Friends & AI Replicas Hang Out Live",
    description:
      "AI-native Discord servers, universal @bot summoning, live stranger Radar with an AI Wingman, and offline Digital Replicas.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kikar AI — Discord-Style AI Servers & Digital Replicas",
    description:
      "Multiplayer AI workspaces, custom @bot summoning in any chat, live Radar matchmaking, WebRTC voice lounges, and offline Digital Twins.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0b0d11",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${inter.variable} ${sora.variable}`}>
      <body className={`${inter.className} min-h-full flex flex-col antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
