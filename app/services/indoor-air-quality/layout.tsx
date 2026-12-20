import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Indoor Air Quality & Ventilation in Westchester, NY",
  description: "Whole-home humidification, dehumidification, ERV ventilation and air filtration in Westchester County, NY and surrounding service areas. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/indoor-air-quality" },
  openGraph: { title: "Indoor Air Quality & Ventilation in Westchester, NY | All Pro Climate Controls", description: "Whole-home humidification, dehumidification, ERV ventilation and air filtration in Westchester County, NY and surrounding service areas. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/indoor-air-quality", type: "website" },
};

export default function Layout({ children }: { children: ReactNode }) { return <>{children}</>; }
