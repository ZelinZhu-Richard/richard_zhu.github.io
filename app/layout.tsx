import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zelinzhu.com"),
  title: "Zelin Zhu (Richard) — AI systems, ML evaluation, quant",
  description:
    "Founder of Nexus Tensor Alpha. Contributor at MeridianAlgo. Building AI-native financial infrastructure and adaptive risk quantification.",
  openGraph: {
    title: "Zelin Zhu (Richard)",
    description:
      "Building AI-native financial infrastructure at Nexus Tensor Alpha. Contributor at MeridianAlgo. Working on real-time risk quantification for NeurIPS 2026.",
    url: "https://zelinzhu.com",
    siteName: "Zelin Zhu (Richard)",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zelin Zhu (Richard)",
    description:
      "Building AI-native financial infrastructure at Nexus Tensor Alpha.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-zinc-200 selection:bg-zinc-200 selection:text-black">
        {children}
      </body>
    </html>
  );
}
