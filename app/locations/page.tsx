
import type { Metadata } from "next";
import Link from "next/link";
import { locations } from "./data";

export const metadata: Metadata = {
  title: "HVAC Service Areas",
  description: "Heating, air conditioning, boiler and heat pump service areas throughout Westchester County, Fairfield County and the Bronx.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/locations" },
  openGraph: { title: "HVAC Service Areas | All Pro Climate Controls", description: "Heating, air conditioning, boiler and heat pump service areas throughout Westchester County, Fairfield County and the Bronx.", url: "https://www.allproclimatecontrolscorporation.com/locations", type: "website" },
};

const groups = [
  {
    title: "Westchester County, New York",
    region: "Westchester County",
  },
  {
    title: "Fairfield County, Connecticut",
    region: "Fairfield County",
  },
  {
    title: "Bronx, New York City",
    region: "New York City",
  },
];

export default function LocationsPage() {
  return (
    <main className="min-h-screen bg-black px-5 pb-24 pt-36 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-widest text-red-500">
          ALL PRO CLIMATE CONTROLS
        </p>

        <h1 className="mt-5 text-4xl font-black md:text-6xl">
          Our HVAC Service Areas
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
          Professional heating, air conditioning, boiler,
          heat pump, mini-split, and HVAC maintenance
          services across 50 communities in New York
          and Connecticut.
        </p>

        <div className="mt-16 space-y-16">
          {groups.map((group) => (
            <section key={group.region}>
              <h2 className="mb-7 text-2xl font-black md:text-3xl">
                {group.title}
              </h2>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {locations
                  .filter(
                    (location) =>
                      location.region === group.region
                  )
                  .map((location) => (
                    <Link
                      key={location.slug}
                      href={`/locations/${location.slug}`}
                      className="rounded-xl border border-white/10 bg-zinc-950 p-5 transition hover:border-red-500/60 hover:bg-zinc-900"
                    >
                      <h3 className="font-black">
                        {location.name}, {location.state}
                      </h3>

                      <p className="mt-2 text-sm text-gray-400">
                        {location.focus}
                      </p>

                      <span className="mt-4 inline-block text-sm font-bold text-red-500">
                        View Services →
                      </span>
                    </Link>
                  ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-20 rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center md:p-12">
          <h2 className="text-3xl font-black">
            Don't See Your Town?
          </h2>

          <p className="mt-4 text-gray-400">
            Contact our team to ask about service availability.
          </p>

          <a
            href="tel:+19144794884"
            className="mt-7 inline-block rounded-xl bg-red-600 px-8 py-4 font-black hover:bg-red-700"
          >
            Call (914) 479-4884
          </a>
        </div>
      </div>
    </main>
  );
}
