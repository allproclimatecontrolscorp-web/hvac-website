
"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  {
    title: "Central AC Installation",
    tag: "New Cooling Systems",
    image:
      "https://i0.wp.com/greenleafair.com/wp-content/uploads/2024/08/Trane-Outdoor-Air-Conditioner-Condenser-2.png?fit=1000%2C1000&ssl=1",
    alt: "Trane central air conditioning condenser",
    description:
      "Professional central air conditioning installations with proper equipment selection, ductwork evaluation, refrigerant piping, and complete startup.",
    details: [
      "Equipment sizing and matching",
      "Condenser and indoor coil installation",
      "Airflow and system commissioning",
    ],
  },
  {
    title: "Bosch High-Efficiency Cooling",
    tag: "Inverter Technology",
    image:
      "https://hvacdirect.com/media/catalog/product/b/o/bova-bmac-bgh96-system.jpg?bg-color=255%2C255%2C255&canvas=700%3A700&fit=bounds&height=700&optimize=high&width=700",
    alt: "Bosch IDS inverter heat pump, furnace, and coil system",
    description:
      "High-efficiency Bosch IDS inverter-driven cooling systems designed for responsive comfort, with heating capability when configured as a heat pump.",
    details: [
      "Bosch IDS equipment options",
      "Matched indoor and outdoor components",
      "Inverter-driven cooling technology",
    ],
  },
  {
    title: "AC Repair & Diagnostics",
    tag: "Troubleshooting",
    image:
      "https://hajekheating.com/_next/image?q=75&url=https%3A%2F%2Fik.imagekit.io%2F4wu305uo4%2Fimage_PV1eEljDp.jpg&w=1920",
    alt: "Air conditioner electrical repair with diagnostic instruments",
    description:
      "Troubleshooting for air conditioners that stop cooling, fail to start, trip electrical protection, or experience intermittent problems.",
    details: [
      "Electrical component testing",
      "Compressor and fan diagnostics",
      "Thermostat and safety circuit evaluation",
    ],
  },
  {
    title: "Evaporator Coil Replacement",
    tag: "Indoor Cooling Equipment",
    image:
      "https://www.bosch-homecomfort.com/ocsmedia/optimized/770x99999/o523630v389_Cased_Coils_and_Uncased_Coils_v3.webp",
    alt: "Bosch exposed A-shaped evaporator coil",
    description:
      "Replacement of leaking or damaged evaporator coils with attention to system compatibility, refrigerant requirements, and installation quality.",
    details: [
      "Coil compatibility evaluation",
      "Pressure testing and evacuation",
      "Cooling performance verification",
    ],
  },
  {
    title: "Outdoor Condenser Replacement",
    tag: "System Upgrades",
    image:
      "https://lirp.cdn-website.com/e49218bf/dms3rep/multi/opt/Install-32-6351b0f9-1280w.jpg",
    alt: "Two outdoor Trane HVAC condensers with diagnostic gauges",
    description:
      "Outdoor condenser replacement with evaluation of the existing refrigerant lines, electrical requirements, equipment pad, and indoor system.",
    details: [
      "Outdoor equipment replacement",
      "Electrical and piping assessment",
      "Startup and operating verification",
    ],
  },
  {
    title: "Smart Thermostats & Controls",
    tag: "Comfort Technology",
    image:
      "https://www.supplyhouse.com/images/products/zoom/thx321wfs3001whoneywellhome01.jpg",
    alt: "Honeywell Home T10 Pro smart thermostat and room sensor",
    description:
      "Installation and configuration of compatible smart thermostats, including Honeywell Home, Ecobee, and other HVAC controls.",
    details: [
      "Smart thermostat installation",
      "Low-voltage wiring diagnostics",
      "System setup and configuration",
    ],
  },
  {
    title: "Condensate Drain Solutions",
    tag: "Water Protection",
    image:
      "https://www.commercestar.net/cdn/shop/files/sg-11134207-7rdyv-mcuamc9f26yfd3.webp?v=1769627625&width=1024",
    alt: "Little Giant condensate removal pump equipment",
    description:
      "Repair and replacement of condensate drainage components to address water leaks, drain blockages, and overflow-related shutdowns.",
    details: [
      "Condensate pump installation",
      "Drain and pan inspection",
      "Float switch protection",
    ],
  },
  {
    title: "Preventive AC Maintenance",
    tag: "Seasonal Service",
    image:
      "https://www.achrnews.com/ext/resources/2025/02-February/Trane-Technician-and-HVAC-Unit.jpg",
    alt: "HVAC technician inspecting an outdoor Trane condenser",
    description:
      "Professional maintenance focused on identifying developing problems, evaluating performance, and preparing your cooling system for seasonal operation.",
    details: [
      "Electrical component inspection",
      "Coil and drain evaluation",
      "Airflow and temperature testing",
    ],
  },
];

const faqs = [
  {
    question: "Should I repair or replace my air conditioner?",
    answer:
      "The best choice depends on equipment age, condition, repair cost, and reliability. We inspect the system before recommending major repairs or replacement.",
  },
  {
    question: "Do you install Bosch cooling systems?",
    answer:
      "Yes. We work with Bosch inverter-driven HVAC systems and can evaluate suitable equipment configurations for your home.",
  },
  {
    question: "Do you replace evaporator coils?",
    answer:
      "Yes. We evaluate coil compatibility, refrigerant type, and overall equipment condition before recommending a replacement.",
  },
  {
    question: "How often should AC maintenance be performed?",
    answer:
      "Most residential systems benefit from a professional cooling inspection before the cooling season, depending on usage, condition, and manufacturer recommendations.",
  },
  {
    question: "Where do you provide service?",
    answer:
      "We serve Port Chester, Westchester County, Greenwich, and surrounding communities. Contact us to confirm service availability.",
  },
];

function EquipmentImage({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-white">
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-900 p-6 text-center">
          <div className="mb-4 h-1 w-14 bg-red-600" />
          <p className="text-xl font-black text-white">
            {title}
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Photo unavailable
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-105"
        />
      )}
    </div>
  );
}

export default function AirConditioningPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(
    null
  );

  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-24 pt-40">
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-red-700/10 blur-[120px]" />

        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            All Pro Climate Controls Corporation
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            Air Conditioning
            <span className="block text-red-600">
              Done the Right Way.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-300">
            Professional air conditioning installation,
            repair, replacement, and maintenance throughout
            Westchester County, Greenwich, and surrounding
            communities.
          </p>

          <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
            From high-efficiency Bosch systems to traditional
            central air conditioning equipment, we focus on
            accurate diagnostics, proper installation, and
            long-term system performance.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/estimate"
              className="rounded-xl bg-red-600 px-8 py-4 text-center font-black transition hover:bg-red-700"
            >
              Request an Estimate
            </Link>

            <a
              href="tel:9144794884"
              className="rounded-xl border border-white/20 px-8 py-4 text-center font-black transition hover:bg-white hover:text-black"
            >
              Call (914) 479-4884
            </a>
          </div>

          <div className="mt-14 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-3">
            {[
              ["Professional Installation", "Equipment matched to your home"],
              ["Detailed Diagnostics", "Identify problems before replacing parts"],
              ["Reliable Maintenance", "Keep cooling equipment performing"],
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

      {/* SERVICE CARDS */}
      <section className="border-y border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            Cooling Solutions
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Complete Air Conditioning Services
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            Explore our cooling services and the equipment
            involved in professional air conditioning work.
          </p>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-black transition duration-300 hover:-translate-y-1 hover:border-red-600/50"
              >
                <EquipmentImage
                  src={service.image}
                  alt={service.alt}
                  title={service.title}
                />

                <div className="flex flex-1 flex-col p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-black uppercase tracking-[3px] text-red-500">
                      {service.tag}
                    </span>

                    <span className="text-sm font-black text-zinc-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-black md:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-5 leading-8 text-zinc-400">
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

                  <Link
                    href="/estimate"
                    className="mt-9 flex items-center justify-between rounded-xl border border-white/15 px-6 py-4 font-black transition hover:border-red-600 hover:bg-red-600"
                  >
                    Request This Service
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REPAIR OR REPLACE */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            Professional Evaluation
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-5xl">
            Repair or Replace Your AC?
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            We evaluate the condition of your existing
            equipment, repair costs, system performance,
            and long-term reliability before recommending
            the next step.
          </p>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-zinc-950 p-9">
              <div className="mb-7 h-1 w-14 bg-red-600" />

              <p className="text-xs font-black uppercase tracking-widest text-red-500">
                Option One
              </p>

              <h3 className="mt-4 text-3xl font-black">
                Repair Your System
              </h3>

              <p className="mt-6 leading-8 text-zinc-400">
                When equipment is otherwise in good
                condition, a targeted repair may restore
                reliable cooling without requiring a
                complete replacement.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-950 p-9">
              <div className="mb-7 h-1 w-14 bg-red-600" />

              <p className="text-xs font-black uppercase tracking-widest text-red-500">
                Option Two
              </p>

              <h3 className="mt-4 text-3xl font-black">
                Upgrade Your Equipment
              </h3>

              <p className="mt-6 leading-8 text-zinc-400">
                Older systems with repeated failures,
                major repair costs, or persistent comfort
                issues may benefit from properly designed
                replacement equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INSTALLATION QUALITY */}
      <section className="border-y border-white/10 bg-zinc-950 px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
              Installation Quality
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              More Than Just Replacing Equipment.
            </h2>

            <p className="mt-7 text-lg leading-8 text-zinc-400">
              Cooling performance depends on more than
              the condenser. Proper airflow, matched
              equipment, refrigerant piping, drainage,
              and controls are all important.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "Equipment sizing and compatibility",
              "Ductwork and airflow evaluation",
              "Refrigerant piping and pressure testing",
              "Evacuation and refrigerant charge verification",
              "Condensate drainage and safety protection",
              "Electrical connections and controls",
              "Startup and system performance testing",
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-start gap-5 rounded-xl border border-white/10 bg-black p-5"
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
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-sm font-black uppercase tracking-[4px] text-red-500">
            Frequently Asked Questions
          </p>

          <h2 className="mt-5 text-center text-4xl font-black md:text-5xl">
            Air Conditioning FAQs
          </h2>

          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-zinc-950"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === index}
                  onClick={() =>
                    setOpenFaq(
                      openFaq === index ? null : index
                    )
                  }
                  className="flex w-full items-center justify-between gap-6 p-6 text-left font-black"
                >
                  {faq.question}

                  <span className="text-2xl text-red-500">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <p className="px-6 pb-6 leading-8 text-zinc-400">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-6xl rounded-3xl border border-red-900/40 bg-gradient-to-br from-red-950/60 to-zinc-950 p-10 text-center md:p-16">
          <p className="text-sm font-black uppercase tracking-[4px] text-red-400">
            All Pro Climate Controls Corporation
          </p>

          <h2 className="mt-6 text-4xl font-black md:text-5xl">
            Need Professional AC Service?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            Contact us for air conditioning installation,
            repair, replacement, and maintenance throughout
            Westchester County and surrounding communities.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/estimate"
              className="rounded-xl bg-red-600 px-8 py-4 font-black transition hover:bg-red-700"
            >
              Request an Estimate
            </Link>

            <a
              href="tel:9144794884"
              className="rounded-xl border border-white/20 px-8 py-4 font-black transition hover:bg-white hover:text-black"
            >
              Call (914) 479-4884
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
