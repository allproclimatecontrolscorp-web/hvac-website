import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Heat Pump Installation & Repair in Westchester, NY",
  description: "Cold-climate heat pumps, ducted and ductless replacements, diagnostics and maintenance in Westchester County and nearby Connecticut. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/heat-pumps" },
  openGraph: { title: "Heat Pump Installation & Repair in Westchester, NY | All Pro Climate Controls", description: "Cold-climate heat pumps, ducted and ductless replacements, diagnostics and maintenance in Westchester County and nearby Connecticut. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/heat-pumps", type: "website" },
};
const options = [
  ["Cold-climate heat pumps", "Evaluate low-temperature heating capacity, backup heat requirements and equipment sizing before selecting a system."],
  ["Ducted heat pump systems", "Assess existing ductwork, airflow, static pressure and indoor equipment before integrating a heat pump."],
  ["Ductless mini-splits", "Plan independent zones for additions, bedrooms and homes without suitable ductwork."],
  ["Heat pump diagnostics", "Investigate inadequate heat, defrost behavior, controls, airflow and equipment performance."],
  ["System replacement", "Compare Mitsubishi, Bosch and other suitable equipment options based on the property and load."],
  ["Seasonal maintenance", "Inspect filters, coils, drains and system operation to identify issues before peak heating or cooling seasons."],
];

export default function HeatPumpsPage() {
  return (
    <main className="min-h-screen bg-black px-6 pb-24 pt-40 text-white">
      <section className="mx-auto max-w-6xl">
        <p className="text-sm font-black uppercase tracking-widest text-red-500">Heat pump services</p>
        <h1 className="mt-5 text-5xl font-black md:text-7xl">Heat Pump Installation & Repair <span className="text-red-500">in Westchester County, NY</span></h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-300">All Pro Climate Controls helps homeowners evaluate cold-climate heat pumps for year-round heating and cooling. We serve Westchester County and nearby Connecticut communities, including Greenwich and Stamford.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/estimate" className="rounded-xl bg-red-600 px-7 py-4 font-bold hover:bg-red-700">Request an Estimate</Link>
          <a href="tel:+19144794884" className="rounded-xl border border-white/20 px-7 py-4 font-bold">Call (914) 479-4884</a>
        </div>
        <h2 className="mt-20 text-3xl font-black">Heat pump solutions</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {options.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-zinc-950 p-7">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-4 leading-7 text-gray-400">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 rounded-2xl border border-white/10 bg-zinc-950 p-8">
          <h2 className="text-3xl font-black">Planning a heat pump upgrade?</h2>
          <p className="mt-4 leading-8 text-gray-300">A heat pump should be selected around the building's heating and cooling needs, not just nominal tonnage. We can discuss load calculations, equipment compatibility, outdoor placement, electrical requirements and existing heating distribution before recommending a replacement.</p>
          <Link href="/services/mini-splits" className="mt-6 inline-block font-bold text-red-500">Explore ductless mini-splits →</Link>
        </div>
      </section>
    </main>
  );
}
