
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ductless Mini-Split Installation & Repair in Westchester, NY",
  description: "Single-zone and multi-zone ductless heat pump installation, repairs and maintenance in Westchester County, NY and surrounding service areas. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/mini-splits" },
  openGraph: { title: "Ductless Mini-Split Installation & Repair in Westchester, NY | All Pro Climate Controls", description: "Single-zone and multi-zone ductless heat pump installation, repairs and maintenance in Westchester County, NY and surrounding service areas. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/mini-splits", type: "website" },
};

const benefits = [
  {
    title: "Heating & Cooling",
    description:
      "Enjoy year-round comfort with one efficient system that provides both heating and air conditioning.",
  },
  {
    title: "Individual Room Control",
    description:
      "Control temperatures independently in bedrooms, living spaces, home offices, and additions.",
  },
  {
    title: "Energy Efficiency",
    description:
      "Inverter-driven technology adjusts system output to match your home's heating and cooling needs.",
  },
  {
    title: "No Traditional Ductwork",
    description:
      "An excellent solution for homes without existing ductwork, renovations, and hard-to-condition rooms.",
  },
];

const services = [
  "Single-zone ductless mini-split installation",
  "Multi-zone ductless system installation",
  "Mitsubishi Hyper-Heat cold-climate systems",
  "Ducted and ductless heat pump solutions",
  "Mini-split troubleshooting and diagnostics",
  "Refrigerant leak detection and repair",
  "Indoor and outdoor unit maintenance",
  "Replacement of aging mini-split equipment",
];

const brands = [
  "Mitsubishi Electric",
  "Fujitsu",
  "Bosch",
  "Other Major Mini-Split Brands",
];

export default function MiniSplitsPage() {
  return (
    <main className="bg-white text-zinc-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-zinc-950 px-6 py-24 text-white md:py-32">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <span className="mb-6 inline-block rounded-full border border-red-500/40 bg-red-500/10 px-5 py-2 text-sm font-bold uppercase tracking-widest text-red-400">
            Professional Ductless Comfort
          </span>

          <h1 className="max-w-4xl text-4xl font-black leading-tight md:text-6xl">
            Ductless Mini-Split
            <span className="block text-red-500">
              Installation & Repair
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">
            Efficient heating and cooling solutions designed
            for your home. All Pro Climate Controls Corporation
            provides professional mini-split installation,
            replacement, maintenance, and diagnostics throughout
            Westchester County and surrounding communities.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="tel:9144794884"
              className="rounded-xl bg-red-600 px-8 py-4 font-bold text-white transition hover:bg-red-700"
            >
              Call (914) 479-4884
            </a>

            <a
              href="/estimate"
              className="rounded-xl border border-white/30 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-black"
            >
              Request a Free Estimate
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="font-bold uppercase tracking-widest text-red-600">
              Modern HVAC Solutions
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Comfort Without Traditional Ductwork
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-600">
              Ductless mini-split systems are an excellent option
              for homeowners looking to improve comfort without
              installing extensive ductwork. Whether you need
              heating and cooling for one room or multiple areas,
              our team can help design a system suited to your
              property's requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8 transition hover:border-red-300 hover:shadow-lg"
              >
                <div className="mb-5 h-1 w-12 rounded-full bg-red-600" />

                <h3 className="text-2xl font-bold">
                  {benefit.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-zinc-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold uppercase tracking-widest text-red-500">
            What We Do
          </p>

          <h2 className="mt-4 text-3xl font-black md:text-5xl">
            Complete Mini-Split Services
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-300">
            From new installations to complex troubleshooting,
            we provide comprehensive ductless heating and
            cooling services for residential properties.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service}
                className="flex items-start gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
              >
                <span className="font-black text-red-500">
                  ✓
                </span>
                <span className="font-medium text-zinc-200">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HYPER HEAT */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-red-600">
              Cold-Climate Technology
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Mitsubishi Hyper-Heat Systems
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-600">
              Mitsubishi Hyper-Heat technology is designed to
              deliver heating performance in cold climates,
              making it a strong option for New York and
              Connecticut homes.
            </p>

            <p className="mt-5 text-lg leading-8 text-zinc-600">
              We help homeowners evaluate equipment sizing,
              indoor unit placement, line-set routing, electrical
              requirements, and installation options for
              dependable year-round comfort.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-zinc-100 p-10">
            <h3 className="text-2xl font-black">
              Designed Around Your Home
            </h3>

            <p className="mt-5 leading-8 text-zinc-600">
              Proper system sizing and installation are essential
              for comfort, efficiency, and equipment longevity.
              Our approach considers room-by-room heating and
              cooling loads, installation requirements, and
              manufacturer specifications.
            </p>

            <div className="mt-8 rounded-xl bg-zinc-950 p-6 text-white">
              <p className="font-bold text-red-400">
                All Pro Climate Controls Corporation
              </p>
              <p className="mt-2 text-sm text-zinc-300">
                Professional heating, cooling, and refrigeration
                services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="bg-zinc-100 px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-black md:text-4xl">
            Mini-Split Equipment We Service
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {brands.map((brand) => (
              <div
                key={brand}
                className="rounded-2xl border border-zinc-200 bg-white p-6 font-bold shadow-sm"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black md:text-4xl">
            Mini-Split Services Near You
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
            Based in Port Chester, NY, we serve homeowners
            throughout Westchester County, including Rye,
            Harrison, Scarsdale, Larchmont, Armonk, White Plains,
            and surrounding communities, as well as Greenwich,
            Connecticut.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-red-600 px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-black md:text-5xl">
            Ready to Upgrade Your Comfort?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-red-50">
            Contact All Pro Climate Controls Corporation
            for a professional mini-split consultation,
            installation estimate, or service appointment.
          </p>

          <a
            href="tel:9144794884"
            className="mt-9 inline-block rounded-xl bg-zinc-950 px-10 py-4 font-bold text-white transition hover:bg-zinc-800"
          >
            Call (914) 479-4884
          </a>
        </div>
      </section>
    </main>
  );
}
