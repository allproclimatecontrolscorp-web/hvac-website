import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Heating System Repair & Installation in Westchester, NY",
  description: "Boiler, furnace, steam, hydronic and heat pump service in Westchester County, NY and surrounding service areas. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/heating" },
  openGraph: { title: "Heating System Repair & Installation in Westchester, NY | All Pro Climate Controls", description: "Boiler, furnace, steam, hydronic and heat pump service in Westchester County, NY and surrounding service areas. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/heating", type: "website" },
};

const services = [
  {
    title: "Boiler Installation & Replacement",
    tag: "Boiler Systems",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/ModCon_boiler_system.jpg",
    description:
      "Professional installation and replacement of cast iron and high-efficiency boilers. We evaluate equipment sizing, existing piping, heating distribution and system performance.",
    details: [
      "Cast iron and high-efficiency boilers",
      "Boiler piping and system connections",
      "Startup and performance testing",
    ],
  },
  {
    title: "Steam Boiler Service",
    tag: "Steam Heating",
    image:
      "https://images.squarespace-cdn.com/content/v1/5b62155b0dbda3e8d45f3ef9/1553455106854-N5IVURMZ4BLQ2I4L1094/Installation%2Bof%2Bnew%2BBurnham%2Bnatural%2Bgas%2Bsteam%2Bboiler.2.jpeg",
    description:
      "Steam boiler maintenance, repair and diagnostics for residential radiator systems, including pressure controls, water levels and heating performance.",
    details: [
      "Steam boiler maintenance",
      "Low-water cutoff and control diagnostics",
      "Pressure and radiator heating issues",
    ],
  },
  {
    title: "Hydronic & Radiant Heating",
    tag: "Hot Water Heating",
    image:
      "https://images.squarespace-cdn.com/content/v1/6689655616fa754d0dad1c67/c7d7229d-50b8-4e55-9df4-cbeb660435a8/IMG_1164.jpg",
    description:
      "Service for hot-water radiators, baseboard heating and radiant floor systems. We diagnose circulation problems, trapped air and uneven heating.",
    details: [
      "Radiant and baseboard heating",
      "Air removal and system balancing",
      "Hydronic piping and distribution",
    ],
  },
  {
    title: "Furnace Installation & Repair",
    tag: "Forced Air Heating",
    image:
      "https://fahrhall.com/wp-content/uploads/2024/01/Lennox-Gas-Furnace-Windsor.jpg",
    description:
      "Furnace diagnostics, repairs, replacement and maintenance for forced-air heating systems, including ignition, blower and electrical control problems.",
    details: [
      "Ignition and flame sensor diagnostics",
      "Blower motors and electrical components",
      "Furnace replacement and commissioning",
    ],
  },
  {
    title: "Bosch Heat Pump Heating",
    tag: "Inverter Technology",
    image:
      "https://fwwebbimage.fwwebb.com/WO/Base/1294310.jpg",
    description:
      "High-efficiency inverter-driven heat pump systems providing heating and cooling, with attention to equipment compatibility and cold-weather performance.",
    details: [
      "Bosch IDS heat pump systems",
      "Compatible dual-fuel configurations",
      "Heat pump installation and diagnostics",
    ],
  },
  {
    title: "Circulator Pumps & Zone Controls",
    tag: "Heating Distribution",
    image:
      "https://i.sstatic.net/oUiHNXA4.png",
    description:
      "Troubleshooting and repair of hydronic circulator pumps, zone valves, switching relays and heating distribution controls.",
    details: [
      "Circulator pump service",
      "Zone valves and switching relays",
      "No-flow and uneven heating diagnostics",
    ],
  },
  {
    title: "Thermostats & Heating Controls",
    tag: "Comfort Technology",
    image:
      "https://static-data2.manualslib.com/product-images/d43/1578720/honeywell-t10-pro-thermostat.jpg",
    description:
      "Installation and troubleshooting of smart thermostats, low-voltage wiring, relays and compatible multi-zone heating controls.",
    details: [
      "Honeywell Home and Ecobee thermostats",
      "Low-voltage control troubleshooting",
      "Heating zone configuration",
    ],
  },
  {
    title: "Heating Maintenance & Diagnostics",
    tag: "Preventive Service",
    image:
      "https://images.carriercms.com/image/upload/w_auto%2Cc_lfill%2Cq_auto%2Cf_auto/v1717701246/bryant/people/take-care-of-your-furnace.jpg",
    description:
      "Seasonal heating inspections and preventive maintenance to identify developing problems and support reliable heating performance.",
    details: [
      "Electrical and control inspection",
      "Heating system performance checks",
      "Preventive maintenance",
    ],
  },
];

const problems = [
  {
    title: "No Heat",
    description: "Boiler, furnace or heat pump not producing heat.",
  },
  {
    title: "Uneven Temperatures",
    description:
      "Cold rooms, airflow restrictions and circulation problems.",
  },
  {
    title: "Boiler Pressure Issues",
    description:
      "Expansion tanks, pressure controls and system leaks.",
  },
  {
    title: "Circulator Problems",
    description:
      "Pump failures, trapped air and poor water circulation.",
  },
  {
    title: "Thermostat Problems",
    description:
      "Wiring, relays and heating control failures.",
  },
  {
    title: "Unusual Heating Noises",
    description:
      "Mechanical, piping and heating equipment problems.",
  },
];

const faqs = [
  {
    question: "Do you service steam and hot-water boilers?",
    answer:
      "Yes. We service steam boilers, hydronic boilers, radiators, baseboard heating, circulator pumps and related controls.",
  },
  {
    question: "Do you install Bosch heat pumps?",
    answer:
      "Yes. We work with Bosch inverter-driven heat pump systems and evaluate suitable configurations for your property.",
  },
  {
    question: "Why are some rooms colder than others?",
    answer:
      "Uneven heating may result from circulation problems, trapped air, airflow restrictions, zoning issues or equipment performance.",
  },
  {
    question: "Should I repair or replace my heating system?",
    answer:
      "The decision depends on equipment age, reliability, condition, repair costs and long-term operating requirements.",
  },
  {
    question: "How often should heating equipment be serviced?",
    answer:
      "Most residential heating systems benefit from annual professional maintenance, subject to manufacturer requirements and equipment condition.",
  },
];

export default function HeatingPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-24 pt-40">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 via-black to-black" />

        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            All Pro Climate Controls Corporation
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            Reliable Heating.
            <span className="block text-red-600">
              Done the Right Way.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-300">
            Professional boiler, furnace, heat pump and hydronic
            heating services throughout Westchester County,
            Greenwich and surrounding communities.
          </p>

          <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
            From restoring heat on a freezing day to installing
            a modern heating system, we focus on accurate
            diagnostics, dependable workmanship and lasting comfort.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="tel:9144794884"
              className="rounded-xl bg-red-600 px-8 py-4 text-center font-black transition hover:bg-red-700"
            >
              No Heat? Call Now
            </a>

            <a
              href="tel:9144794884"
              className="rounded-xl border border-white/20 px-8 py-4 text-center font-black transition hover:bg-white hover:text-black"
            >
              Request an Estimate
            </a>
          </div>

          <div className="mt-14 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-3">
            {[
              ["Boiler Specialists", "Steam and hydronic heating"],
              ["Modern Heating", "Furnaces and heat pumps"],
              [
                "Detailed Diagnostics",
                "Controls, zoning and circulation",
              ],
            ].map(([title, description]) => (
              <div key={title}>
                <div className="mb-4 h-1 w-12 bg-red-600" />
                <h3 className="text-lg font-black">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HEATING SERVICES */}
      <section className="border-y border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            Heating Solutions
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Complete Heating Services
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            From traditional steam and hot-water boilers to
            high-efficiency furnaces and inverter heat pumps,
            we provide comprehensive heating solutions.
          </p>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-black transition duration-300 hover:-translate-y-1 hover:border-red-600/50"
              >
                <div className="relative h-64 overflow-hidden bg-zinc-900">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-6 right-6">
                    <span className="rounded-md bg-red-600 px-3 py-1 text-xs font-black uppercase tracking-wider">
                      {service.tag}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-8">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-black">
                      {service.title}
                    </h3>

                    <span className="text-sm font-black text-zinc-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-6 leading-8 text-zinc-400">
                    {service.description}
                  </p>

                  <ul className="mt-7 flex-1 space-y-4">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-sm leading-6 text-zinc-300"
                      >
                        <span className="font-black text-red-500">
                          ✓
                        </span>
                        {detail}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="tel:9144794884"
                    className="mt-9 flex items-center justify-between rounded-xl border border-white/15 px-6 py-4 font-black transition hover:border-red-600 hover:bg-red-600"
                  >
                    Request This Service
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMMON PROBLEMS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            Heating Diagnostics
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Common Heating Problems We Diagnose
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-zinc-400">
            We identify the source of heating problems before
            recommending repairs or equipment replacement.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {problems.map((problem, index) => (
              <div
                key={problem.title}
                className="rounded-2xl border border-white/10 bg-zinc-950 p-7 transition hover:border-red-600/50"
              >
                <span className="text-sm font-black text-red-500">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 text-xl font-black">
                  {problem.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-400">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REPAIR OR REPLACE */}
      <section className="border-y border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            Professional Evaluation
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Repair or Replace Your Heating System?
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            Not every heating problem requires a new system.
            We evaluate equipment condition, reliability,
            repair costs and overall performance before
            recommending the next step.
          </p>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-black p-9">
              <div className="mb-7 h-1 w-14 bg-red-600" />

              <p className="text-xs font-black uppercase tracking-widest text-red-500">
                Option One
              </p>

              <h3 className="mt-4 text-3xl font-black">
                Repair Your Heating System
              </h3>

              <p className="mt-6 leading-8 text-zinc-400">
                When equipment is otherwise in good condition,
                a targeted repair may restore dependable
                heating without requiring full replacement.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black p-9">
              <div className="mb-7 h-1 w-14 bg-red-600" />

              <p className="text-xs font-black uppercase tracking-widest text-red-500">
                Option Two
              </p>

              <h3 className="mt-4 text-3xl font-black">
                Upgrade Your Heating Equipment
              </h3>

              <p className="mt-6 leading-8 text-zinc-400">
                For aging systems with repeated failures,
                expensive repairs or ongoing comfort issues,
                a properly designed replacement may provide
                better long-term value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INSTALLATION QUALITY */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
              Installation Quality
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Heating Performance Starts With the Details.
            </h2>

            <p className="mt-7 text-lg leading-8 text-zinc-400">
              A properly operating heating system depends
              on more than the boiler or furnace. Controls,
              circulation, airflow, piping and distribution
              all affect comfort and reliability.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "Equipment sizing and compatibility",
              "Hydronic piping and circulation",
              "Steam system operation and controls",
              "Furnace airflow and ductwork",
              "Thermostat and zoning configuration",
              "System safety and operational testing",
              "Startup and performance verification",
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-start gap-5 rounded-xl border border-white/10 bg-zinc-950 p-5"
              >
                <span className="font-black text-red-500">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="font-semibold text-zinc-200">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-sm font-black uppercase tracking-[4px] text-red-500">
            Frequently Asked Questions
          </p>

          <h2 className="mt-5 text-center text-4xl font-black md:text-5xl">
            Heating Service FAQs
          </h2>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-white/10 bg-black"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 font-black [&::-webkit-details-marker]:hidden">
                  {faq.question}

                  <span className="text-2xl text-red-500 group-open:hidden">
                    +
                  </span>

                  <span className="hidden text-2xl text-red-500 group-open:block">
                    −
                  </span>
                </summary>

                <p className="px-6 pb-6 leading-8 text-zinc-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl rounded-3xl border border-red-900/40 bg-gradient-to-br from-red-950/60 to-zinc-950 p-10 text-center md:p-16">
          <p className="text-sm font-black uppercase tracking-[4px] text-red-400">
            All Pro Climate Controls Corporation
          </p>

          <h2 className="mt-6 text-4xl font-black md:text-5xl">
            Need Professional Heating Service?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            Contact us for boiler, furnace, heat pump,
            hydronic heating, repair and maintenance
            throughout Westchester County and surrounding
            communities.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="tel:9144794884"
              className="rounded-xl bg-red-600 px-8 py-4 font-black transition hover:bg-red-700"
            >
              Call (914) 479-4884
            </a>

            <a
              href="tel:9144794884"
              className="rounded-xl border border-white/20 px-8 py-4 font-black transition hover:bg-white hover:text-black"
            >
              Request an Estimate
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
