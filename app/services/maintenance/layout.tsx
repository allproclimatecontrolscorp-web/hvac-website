import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "HVAC Maintenance & Service Plans in Westchester, NY",
  description: "Preventive maintenance for AC systems, furnaces, gas and oil boilers in Westchester County, NY and surrounding service areas. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/maintenance" },
  openGraph: { title: "HVAC Maintenance & Service Plans in Westchester, NY | All Pro Climate Controls", description: "Preventive maintenance for AC systems, furnaces, gas and oil boilers in Westchester County, NY and surrounding service areas. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/maintenance", type: "website" },
};

export default function Layout({ children }: { children: ReactNode }) { return <>{children}</>; }
