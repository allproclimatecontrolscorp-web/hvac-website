import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Water Heater Repair & Replacement in Westchester, NY",
  description: "Water heater service, installation, replacement and maintenance in Westchester County, NY and surrounding service areas. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/water-heaters" },
  openGraph: { title: "Water Heater Repair & Replacement in Westchester, NY | All Pro Climate Controls", description: "Water heater service, installation, replacement and maintenance in Westchester County, NY and surrounding service areas. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/water-heaters", type: "website" },
};

export default function WaterHeatersPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="px-6 pb-24 pt-40">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            Water Heater Services
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            Reliable Hot Water
            <span className="block text-red-600">
              Installed the Right Way.
            </span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-400">
            All Pro Climate Controls provides professional water heater
            installation, replacement, repair and maintenance throughout
            Westchester County and surrounding areas.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/estimate"
              className="rounded-xl bg-red-600 px-8 py-4 text-center font-black transition hover:bg-red-700"
            >
              Get a Free Estimate
            </Link>

            <a
              href="tel:9144794884"
              className="rounded-xl border border-white/20 px-8 py-4 text-center font-black transition hover:bg-white hover:text-black"
            >
              Call 914-479-4884
            </a>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="border-y border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            Hot Water Solutions
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Complete Water Heater Services
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2">

            {[
              "Water Heater Installation",
              "Water Heater Replacement",
              "Water Heater Repair",
              "Tank Water Heaters",
              "High-Efficiency Water Heaters",
              "Temperature & Pressure Issues",
              "Water Heater Diagnostics",
              "Preventative Maintenance",
            ].map((service) => (
              <div
                key={service}
                className="rounded-2xl border border-white/10 bg-black p-6 font-bold"
              >
                <span className="mr-3 text-red-500">✓</span>
                {service}
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* REPAIR / REPLACE */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">

          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-9">
            <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
              Water Heater Repair
            </p>

            <h2 className="mt-4 text-3xl font-black">
              No Hot Water?
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              We diagnose water heater performance problems and help determine
              whether repair or replacement is the better option for the
              equipment and property.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-9">
            <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
              Water Heater Replacement
            </p>

            <h2 className="mt-4 text-3xl font-black">
              Time for a New System?
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              All Pro can provide a properly planned replacement based on
              capacity, efficiency, existing connections and the hot water
              demands of the property.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-5xl rounded-3xl border border-red-900/40 bg-gradient-to-br from-red-950/50 to-zinc-950 p-10 text-center md:p-16">

          <h2 className="text-4xl font-black md:text-5xl">
            Need Water Heater Service?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-300">
            Contact All Pro Climate Controls for water heater service,
            replacement or installation.
          </p>

          <a
            href="tel:9144794884"
            className="mt-8 inline-block rounded-xl bg-red-600 px-8 py-4 font-black transition hover:bg-red-700"
          >
            Call All Pro
          </a>

        </div>
      </section>

    </main>
  );
}