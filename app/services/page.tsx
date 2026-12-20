import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "HVAC Services in Westchester County",
  description: "Explore All Pro Climate Controls heating, cooling, boiler, heat pump, water heater and commercial HVAC services.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services" },
  openGraph: { title: "HVAC Services in Westchester County | All Pro Climate Controls", description: "Explore All Pro Climate Controls heating, cooling, boiler, heat pump, water heater and commercial HVAC services.", url: "https://www.allproclimatecontrolscorporation.com/services", type: "website" },
};
const services = [
  ["air-conditioning", "AC Repair & Installation", "Central AC repairs, replacements, equipment selection and seasonal maintenance"],
  ["boilers", "Boiler Repair & Replacement", "Steam and hot-water boiler repair, replacement, hydronic heating controls and maintenance"],
  ["commercial-hvac", "Commercial HVAC Repair & Installation", "Light-commercial HVAC diagnostics, equipment replacement and maintenance"],
  ["emergency", "Emergency HVAC Repair", "Urgent heating, boiler, air conditioning and heat pump troubleshooting. Call to check availability"],
  ["heat-pumps", "Heat Pump Installation & Repair", "Cold-climate heat pump installation, ducted and ductless system selection, repairs and maintenance"],
  ["heating", "Heating System Repair & Installation", "Boiler, furnace, steam, hydronic and heat pump service"],
  ["hvac-repair", "HVAC Repair & Diagnostics", "Heating and cooling troubleshooting, airflow diagnostics and equipment repair"],
  ["indoor-air-quality", "Indoor Air Quality & Ventilation", "Whole-home humidification, dehumidification, ERV ventilation and air filtration"],
  ["maintenance", "HVAC Maintenance & Service Plans", "Preventive maintenance for AC systems, furnaces, gas and oil boilers"],
  ["mini-splits", "Ductless Mini-Split Installation & Repair", "Single-zone and multi-zone ductless heat pump installation, repairs and maintenance"],
  ["refrigeration", "Commercial Refrigeration Service", "Walk-in cooler and freezer diagnostics and commercial refrigeration service"],
  ["water-heaters", "Water Heater Repair & Replacement", "Water heater service, installation, replacement and maintenance"],
];
export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black px-5 pb-24 pt-36 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-black md:text-6xl">Heating & Cooling Services</h1>
        <p className="mt-6 max-w-3xl text-lg text-gray-300">Explore HVAC repair, maintenance and installation options for homes and businesses in our service area.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([slug, title, text]) => (
            <Link key={slug} href={`/services/${slug}`} className="rounded-2xl border border-white/10 bg-zinc-950 p-7 hover:border-red-500">
              <h2 className="text-xl font-bold">{title}</h2><p className="mt-3 text-gray-400">{text}.</p><span className="mt-5 inline-block font-bold text-red-500">Explore service →</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
