import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const description =
  "An open source runtime that puts builders, reviewers and a lead behind the coding agent you already use. Builders work in their own sandbox on your own machine, a fresh reviewer checks every change, and you decide what merges.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Skelcrew · your own team of AI agents",
  description,
  icons: {
    icon: "/skel-icon.png",
    apple: "/skel-icon.png",
  },
  openGraph: {
    siteName: "Skelcrew",
    title: "Skelcrew · your own team of AI agents",
    description:
      "Your own team of AI agents that build, test and ship code. Open source, in your own harness, on your own infra.",
    url: site.url,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Skelcrew: your own team of AI agents that build, test and ship code.",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0e0e0d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
