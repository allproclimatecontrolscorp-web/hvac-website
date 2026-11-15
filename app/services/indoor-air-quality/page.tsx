
"use client";

import { useState } from "react";

const PHONE = "9144794884";
const EMAIL = "allproclimatecontrolscorp@gmail.com";

// Actual equipment image URLs from HVAC suppliers.
const equipment = [
  {
    id: "erv",
    title: "Energy Recovery Ventilation",
    model: "Broan ERV",
    tag: "Fresh Air & Energy Recovery",
    image:
      "https://www.sylvane.com/cdn/shop/files/broan-b210e75r-ai-series-210-cfm-energy-recovery-ventilator-side-ports-main.png?v=1753818088&width=1214",
    description:
      "Bring fresh outdoor air into your home while exhausting stale indoor air. ERV systems recover heat and some moisture energy to help reduce ventilation-related energy losses.",
    features: [
      "Whole-home ERV installation",
      "Fresh air intake and exhaust ductwork",
      "Energy recovery ventilation",
      "Motorized dampers and controls",
      "Supply and exhaust airflow balancing",
      "ERV maintenance and filter cleaning",
    ],
  },
  {
    id: "hrv",
    title: "Heat Recovery Ventilation",
    model: "Broan HRV",
    tag: "Whole-Home Ventilation",
    image:
      "https://www.sylvane.com/cdn/shop/files/broan-b230h75r-230-cfm-heat-recovery-ventilator-side-ports-main.png?v=1752261385&width=1214",
    description:
      "Provide controlled ventilation with heat recovery equipment designed to exchange stale indoor air with fresh outdoor air.",
    features: [
      "HRV equipment installation",
      "Fresh air and exhaust connections",
      "Insulated ventilation ductwork",
      "Control system integration",
      "Airflow balancing and testing",
      "HRV maintenance",
    ],
  },
  {
    id: "dehumidifier",
    title: "Whole-Home Dehumidification",
    model: "AprilAire E100",
    tag: "Humidity Control",
    image:
      "https://purefilters.ca/cdn/shop/files/E100_1_800x.png?v=1753235263",
    description:
      "Control excess moisture in basements, crawlspaces, and living areas with dedicated whole-home dehumidification equipment.",
    features: [
      "AprilAire E-series dehumidifiers",
      "Basement and crawlspace applications",
      "Dedicated ductwork",
      "Automatic humidity controls",
      "Condensate pumps and drainage",
      "Maintenance and service",
    ],
  },
  {
    id: "humidifier",
    title: "Whole-Home Humidification",
    model: "AprilAire 600",
    tag: "Winter Comfort",
    image:
      "https://www.sylvane.com/cdn/shop/files/aprilaire-600-whole-house-humidifiers-auto-main.png?v=1752259332&width=1214",
    description:
      "Maintain comfortable humidity during dry winter months with a whole-home humidifier integrated into compatible HVAC equipment.",
    features: [
      "AprilAire humidifier installation",
      "Automatic humidistats",
      "Water supply and drain connections",
      "Humidifier control wiring",
      "Water panel replacement",
      "Seasonal maintenance",
    ],
  },
  {
    id: "filtration",
    title: "Advanced Air Filtration",
    model: "AprilAire 1410",
    tag: "Air Filtration",
    image:
      "https://cdn.lsicloud.net/torrcosupl/originalimages/Aprilaire_1410.jpg",
    description:
      "Improve particle filtration with properly selected whole-home media filters and air cleaning equipment.",
    features: [
      "Whole-home media filter cabinets",
      "High-efficiency air filtration",
      "Electronic air cleaner service",
      "MERV filter selection",
      "Static pressure and airflow evaluation",
      "Filter replacement",
    ],
  },
  {
    id: "uv",
    title: "UV-C HVAC Treatment",
    model: "Field Controls UV-Aire",
    tag: "Coil & Air Treatment",
    image:
      "https://d3501hjdis3g5w.cloudfront.net/images/products/zoom/f-cuv16nocords.jpg",
    description:
      "UV-C equipment can help limit certain microbial growth on compatible HVAC surfaces and can complement filtration and regular maintenance.",
    features: [
      "UV-C HVAC treatment equipment",
      "Compatible coil treatment applications",
      "Professional electrical installation",
      "UV lamp replacement",
      "Equipment inspection",
    ],
  },
];

const recommendations: Record<
  string,
  {
    title: string;
    description: string;
    items: string[];
  }
> = {
  stale: {
    title: "Energy Recovery Ventilation",
    description:
      "ERV and HRV systems provide controlled fresh air while removing stale indoor air.",
    items: [
      "ERV or HRV installation",
      "Fresh air ductwork",
      "Ventilation controls",
      "Airflow balancing",
    ],
  },
  humid: {
    title: "Whole-Home Dehumidification",
    description:
      "Dedicated dehumidification can help control excess indoor moisture.",
    items: [
      "AprilAire dehumidifier",
      "Humidity controls",
      "Condensate drainage",
      "Ductwork integration",
    ],
  },
  dry: {
    title: "Whole-Home Humidification",
    description:
      "Automatic humidification can improve comfort during dry winter conditions.",
    items: [
      "AprilAire humidifier",
      "Automatic humidistat",
      "Water connections",
      "Seasonal maintenance",
    ],
  },
  dust: {
    title: "Advanced Air Filtration",
    description:
      "Whole-home media filtration can help capture airborne particles.",
    items: [
      "Media filter cabinet",
      "MERV filter selection",
      "Static pressure testing",
      "Filter maintenance",
    ],
  },
  uv: {
    title: "UV-C HVAC Treatment",
    description:
      "UV-C systems can help control certain microbial growth on compatible HVAC coil surfaces.",
    items: [
      "UV-C equipment",
      "Professional installation",
      "Lamp maintenance",
      "System inspection",
    ],
  },
};

const faqs = [
  {
    q: "What does an ERV do?",
    a: "An Energy Recovery Ventilator exchanges stale indoor air with fresh outdoor air while recovering some heat and moisture energy.",
  },
  {
    q: "What is the difference between an ERV and HRV?",
    a: "Both recover heat during ventilation. An ERV also transfers some moisture, while an HRV primarily transfers heat.",
  },
  {
    q: "Can an ERV connect to existing HVAC ductwork?",
    a: "Often, yes. The correct installation depends on the air handler, ductwork, controls, and ventilation requirements.",
  },
  {
    q: "Do ERV systems need maintenance?",
    a: "Yes. Filters, fans, outdoor terminations, and the recovery core require periodic maintenance according to manufacturer instructions.",
  },
  {
    q: "Can an ERV replace a dehumidifier?",
    a: "Not necessarily. An ERV provides ventilation and moisture energy recovery, but it is not a dedicated dehumidifier.",
  },
  {
    q: "What humidity level should my home maintain?",
    a: "Many homes target approximately 30% to 50% relative humidity, adjusted for outdoor temperature and condensation risk.",
  },
  {
    q: "Do you install AprilAire equipment?",
    a: "Yes. We install and service compatible AprilAire humidifiers, dehumidifiers, and filtration equipment.",
  },
];

function EquipmentImage({
  src,
  title,
  height = "h-60",
}: {
  src: string;
  title: string;
  height?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`${height} flex w-full items-center justify-center overflow-hidden bg-white`}
    >
      {failed ? (
        <div className="p-6 text-center">
          <p className="text-lg font-black text-zinc-800">
            {title}
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Product photo unavailable
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain p-4"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function IndoorAirQualityPage() {
  const [concern, setConcern] = useState("stale");
  const selected = recommendations[concern];

  function estimate(service: string) {
    const subject = encodeURIComponent(
      `Indoor Air Quality Estimate - ${service}`
    );

    const body = encodeURIComponent(
      `Hello All Pro Climate Controls Corporation,\n\n` +
        `I would like an estimate for ${service}.\n\n` +
        `Name:\nService Address:\nPhone:\n` +
        `Existing HVAC Equipment:\nProject Details:\n\nThank you.`
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <main className="bg-white text-zinc-950">
      {/* HERO */}
      <section className="bg-zinc-950 px-6 py-28 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-[0.25em] text-red-500">
            All Pro Climate Controls Corporation
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            Better Air.
            <span className="block text-red-500">
              Better Home Comfort.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-300">
            Professional indoor air quality solutions including
            Energy Recovery Ventilation, fresh air systems,
            whole-home humidity control, advanced filtration,
            and UV-C HVAC treatment.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-xl bg-red-600 px-8 py-4 font-bold hover:bg-red-700"
            >
              Explore Our Services
            </a>

            <a
              href="#erv"
              className="rounded-xl border border-white/30 px-8 py-4 font-bold hover:bg-white hover:text-black"
            >
              Explore ERV Systems
            </a>

            <a
              href={`tel:${PHONE}`}
              className="rounded-xl border border-white/30 px-8 py-4 font-bold hover:bg-white hover:text-black"
            >
              (914) 479-4884
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-600">
            Indoor Air Quality Specialists
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">
            Your Home Needs More Than Heating and Cooling
          </h2>

          <p className="mt-7 max-w-4xl text-lg leading-8 text-zinc-600">
            Indoor comfort depends on more than temperature.
            Ventilation, filtration, and humidity control all
            affect the indoor environment. We design and install
            equipment that integrates with your HVAC system.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Fresh Air", "ERV and HRV ventilation systems."],
              [
                "02",
                "Humidity Control",
                "Whole-home humidifiers and dehumidifiers.",
              ],
              [
                "03",
                "Air Filtration",
                "Media filtration and HVAC air treatment.",
              ],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8"
              >
                <p className="text-4xl font-black text-red-600">
                  {number}
                </p>
                <h3 className="mt-5 text-xl font-black">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-zinc-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIX SERVICES WITH REAL EQUIPMENT PHOTOS */}
      <section id="services" className="bg-zinc-100 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-600">
            Our Services
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Complete Indoor Air Quality Solutions
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
            Professional equipment installation, controls,
            airflow testing, and maintenance.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {equipment.map((service) => (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <EquipmentImage
                  src={service.image}
                  title={service.model}
                  height="h-64"
                />

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-sm font-black uppercase tracking-widest text-red-600">
                    {service.tag}
                  </p>

                  <h3 className="mt-3 text-2xl font-black">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm font-bold text-zinc-500">
                    Featured Equipment: {service.model}
                  </p>

                  <p className="mt-5 leading-7 text-zinc-600">
                    {service.description}
                  </p>

                  <ul className="mt-7 flex-1 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-zinc-700"
                      >
                        <span className="font-black text-red-600">
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => estimate(service.title)}
                    className="mt-9 rounded-xl bg-zinc-950 px-6 py-4 font-bold text-white hover:bg-red-600"
                  >
                    Request an Estimate
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED ERV */}
      <section id="erv" className="bg-zinc-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-500">
            Featured Indoor Air Quality Service
          </p>

          <h2 className="mt-5 max-w-5xl text-4xl font-black md:text-6xl">
            Energy Recovery Ventilation
            <span className="block text-red-500">
              Fresh Air for Your Entire Home
            </span>
          </h2>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-lg leading-8 text-zinc-300">
                An Energy Recovery Ventilator brings controlled
                outdoor air into your home while exhausting
                stale indoor air.
              </p>

              <p className="mt-6 leading-8 text-zinc-300">
                Its recovery core transfers some heat and
                moisture energy between the air streams,
                reducing some ventilation-related energy losses.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "Fresh outdoor air supply",
                  "Stale indoor air exhaust",
                  "Heat and moisture energy recovery",
                  "Dedicated or integrated ductwork",
                  "Professional airflow balancing",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="font-black text-red-500">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  estimate("Whole-Home ERV Installation")
                }
                className="mt-10 rounded-xl bg-red-600 px-9 py-4 font-bold hover:bg-red-700"
              >
                Request an ERV Installation Estimate
              </button>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white">
              <EquipmentImage
                src={equipment[0].image}
                title="Broan Energy Recovery Ventilator"
                height="h-96"
              />
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              [
                "Controlled Fresh Air",
                "Introduce outdoor air through a designed ventilation system.",
              ],
              [
                "Energy Recovery",
                "Recover some heat and moisture energy from outgoing air.",
              ],
              [
                "Balanced Ventilation",
                "Measure and adjust supply and exhaust airflow.",
              ],
            ].map(([title, description]) => (
              <div
                key={title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8"
              >
                <h3 className="text-xl font-black">
                  {title}
                </h3>
                <p className="mt-4 leading-7 text-zinc-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ERV INSTALLATION */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-600">
            ERV Installation
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Designed, Installed & Balanced
          </h2>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-zinc-600">
            Proper ERV installation requires equipment
            selection, duct sizing, fresh air intake placement,
            controls, and airflow balancing.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "01",
                "Home Evaluation",
                "Review your home, ventilation needs, and existing HVAC equipment.",
              ],
              [
                "02",
                "Ventilation Design",
                "Plan fresh air supply, exhaust, duct sizing, and controls.",
              ],
              [
                "03",
                "Professional Installation",
                "Install the ERV, ductwork, connections, and controls.",
              ],
              [
                "04",
                "Airflow Balancing",
                "Measure and adjust supply and exhaust airflow.",
              ],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7"
              >
                <p className="text-4xl font-black text-red-600">
                  {number}
                </p>
                <h3 className="mt-5 text-xl font-black">
                  {title}
                </h3>
                <p className="mt-4 leading-7 text-zinc-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ERV MAINTENANCE */}
      <section className="bg-zinc-100 px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="font-black uppercase tracking-widest text-red-600">
              ERV Maintenance & Service
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Keep Your Fresh Air System Performing Properly
            </h2>

            <p className="mt-7 text-lg leading-8 text-zinc-600">
              ERV systems need periodic maintenance.
              Dirty filters, blocked outdoor terminations,
              and neglected components can reduce ventilation
              performance.
            </p>

            <p className="mt-5 leading-8 text-zinc-600">
              We provide ERV inspections, filter maintenance,
              fan and control checks, and airflow verification.
            </p>

            <button
              type="button"
              onClick={() => estimate("ERV Maintenance")}
              className="mt-8 rounded-xl bg-red-600 px-8 py-4 font-bold text-white hover:bg-red-700"
            >
              Request ERV Maintenance
            </button>
          </div>

          <div className="rounded-3xl bg-zinc-950 p-9 text-white">
            <h3 className="text-2xl font-black">
              ERV Maintenance Checklist
            </h3>

            <ul className="mt-8 space-y-4">
              {[
                "Inspect and clean or replace ERV filters",
                "Inspect the energy recovery core",
                "Check supply and exhaust fan operation",
                "Inspect outdoor intake and exhaust",
                "Inspect accessible ductwork",
                "Verify dampers and controls",
                "Check ventilation airflow",
                "Inspect condensate drainage if applicable",
                "Document maintenance findings",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="font-black text-red-500">
                    ✓
                  </span>
                  <span className="text-zinc-200">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SELECTOR */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-600">
            Find Your Solution
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            What Would You Like to Improve?
          </h2>

          <div className="mt-10 flex flex-wrap gap-3">
            {[
              ["stale", "Stale Indoor Air"],
              ["humid", "High Humidity"],
              ["dry", "Dry Indoor Air"],
              ["dust", "Dust & Particles"],
              ["uv", "Coil Treatment"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setConcern(key)}
                className={`rounded-xl px-6 py-3 font-bold ${
                  concern === key
                    ? "bg-red-600 text-white"
                    : "border border-zinc-200 bg-zinc-100 hover:bg-zinc-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-10 rounded-3xl bg-zinc-950 p-8 text-white md:grid-cols-2 md:p-12">
            <div>
              <p className="font-black uppercase tracking-widest text-red-500">
                Recommended Approach
              </p>

              <h3 className="mt-4 text-3xl font-black">
                {selected.title}
              </h3>

              <p className="mt-6 leading-8 text-zinc-300">
                {selected.description}
              </p>

              <button
                type="button"
                onClick={() => estimate(selected.title)}
                className="mt-8 rounded-xl bg-red-600 px-8 py-4 font-bold hover:bg-red-700"
              >
                Request a Consultation
              </button>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
              <h4 className="text-xl font-black">
                Available Solutions
              </h4>

              <ul className="mt-7 space-y-5">
                {selected.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="font-black text-red-500">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HUMIDITY CONTROL */}
      <section className="bg-zinc-100 px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="font-black uppercase tracking-widest text-red-600">
              Whole-Home Humidity Control
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Humidifiers & Dehumidifiers
            </h2>

            <p className="mt-7 text-lg leading-8 text-zinc-600">
              We install and maintain whole-home humidity
              control systems, including AprilAire equipment.
              Our services include equipment sizing, ductwork,
              controls, water connections, and condensate drainage.
            </p>

            <button
              type="button"
              onClick={() =>
                estimate("Whole-Home Humidity Control")
              }
              className="mt-8 rounded-xl bg-red-600 px-8 py-4 font-bold text-white hover:bg-red-700"
            >
              Request a Humidity Control Estimate
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <EquipmentImage
                src={equipment[2].image}
                title="AprilAire E100 Dehumidifier"
                height="h-52"
              />
              <p className="p-5 text-lg font-black">
                Whole-Home Dehumidifiers
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <EquipmentImage
                src={equipment[3].image}
                title="AprilAire 600 Humidifier"
                height="h-52"
              />
              <p className="p-5 text-lg font-black">
                Whole-Home Humidifiers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM INTEGRATION */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-600">
            Our Approach
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Complete Mechanical System Integration
          </h2>

          <p className="mt-7 max-w-4xl text-lg leading-8 text-zinc-600">
            Indoor air quality equipment must work with your
            existing HVAC system. We evaluate ductwork,
            airflow, controls, and equipment compatibility
            before recommending solutions.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              [
                "Ductwork & Airflow",
                "Duct sizing, static pressure, and ventilation balancing.",
              ],
              [
                "Controls & Integration",
                "Thermostats, humidistats, dampers, and relays.",
              ],
              [
                "Testing & Maintenance",
                "Operational verification and equipment care.",
              ],
            ].map(([title, description]) => (
              <div
                key={title}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-8"
              >
                <h3 className="text-xl font-black">
                  {title}
                </h3>
                <p className="mt-4 leading-7 text-zinc-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-zinc-100 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-4xl font-black md:text-5xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-12 space-y-4">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-zinc-200 bg-white p-6"
              >
                <summary className="cursor-pointer text-lg font-bold">
                  {item.q}
                </summary>

                <p className="mt-5 leading-7 text-zinc-600">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-red-600 px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-black md:text-5xl">
            Improve Your Home's Indoor Air Quality
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8">
            Serving Port Chester, Westchester County,
            Greenwich, and surrounding communities.
            Contact All Pro Climate Controls Corporation
            for professional ventilation, filtration,
            and humidity control solutions.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${PHONE}`}
              className="rounded-xl bg-zinc-950 px-9 py-4 font-bold"
            >
              Call (914) 479-4884
            </a>

            <button
              type="button"
              onClick={() =>
                estimate("Indoor Air Quality Consultation")
              }
              className="rounded-xl border border-white px-9 py-4 font-bold hover:bg-white hover:text-red-600"
            >
              Request a Free Estimate
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
