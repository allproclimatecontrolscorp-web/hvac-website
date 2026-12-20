import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "AC Repair & Installation in Westchester, NY",
  description: "Central AC repairs, replacements, equipment selection and seasonal maintenance in Westchester County, NY and surrounding service areas. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/air-conditioning" },
  openGraph: { title: "AC Repair & Installation in Westchester, NY | All Pro Climate Controls", description: "Central AC repairs, replacements, equipment selection and seasonal maintenance in Westchester County, NY and surrounding service areas. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/air-conditioning", type: "website" },
};

export default function Layout({ children }: { children: ReactNode }) { return <>{children}</>; }
