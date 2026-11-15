
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Header from "./components/Header";
import WeatherTime from "./components/WeatherTime";
import AllProAI from "./components/AllProAI";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://www.allproclimatecontrolscorporation.com"
  ),

  title: {
    default:
      "All Pro Climate Controls | HVAC Services in Westchester County, NY",
    template: "%s | All Pro Climate Controls",
  },

  description:
    "Professional heating, cooling, refrigeration, boiler, heat pump, mini-split, water heater and commercial HVAC services throughout Westchester County, NY.",

  keywords: [
    "HVAC Westchester County",
    "AC repair Westchester",
    "boiler repair Westchester",
    "heat pump installation Westchester",
    "mini split installation Westchester",
    "HVAC contractor Westchester NY",
    "All Pro Climate Controls",
  ],

  authors: [
    {
      name: "All Pro Climate Controls Corp.",
    },
  ],

  creator: "All Pro Climate Controls Corp.",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.allproclimatecontrolscorporation.com",
    siteName: "All Pro Climate Controls",
    title:
      "All Pro Climate Controls | Heating • Cooling • Refrigeration",
    description:
      "Professional HVAC installation, repair and maintenance throughout Westchester County, NY.",
  },

  // ALL PRO COMPANY LOGO AS BROWSER ICON
  icons: {
    icon: [
      {
        url: "/newlogo.png",
        type: "image/png",
      },
    ],
    shortcut: "/newlogo.png",
    apple: "/newlogo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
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
      <body className="min-h-full bg-black text-white">
        {/* COMPANY HEADER AND NAVIGATION */}
        <Header />

        {/* WEATHER AND TIME */}
        <WeatherTime />

        {/* WEBSITE CONTENT */}
        {children}

        {/* ALL PRO AI - ADVANCED CHAT ASSISTANT */}
        <AllProAI />
      </body>
    </html>
  );
}
