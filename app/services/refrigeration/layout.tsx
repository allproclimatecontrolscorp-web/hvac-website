import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Commercial Refrigeration Service in Westchester, NY",
  description: "Walk-in cooler and freezer diagnostics and commercial refrigeration service in Westchester County, NY and surrounding service areas. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/refrigeration" },
  openGraph: { title: "Commercial Refrigeration Service in Westchester, NY | All Pro Climate Controls", description: "Walk-in cooler and freezer diagnostics and commercial refrigeration service in Westchester County, NY and surrounding service areas. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/refrigeration", type: "website" },
};

export default function Layout({ children }: { children: ReactNode }) { return <>{children}</>; }
