
"use client";

import { useState } from "react";

type Equipment = "ac" | "furnace" | "gas" | "high" | "oil";
type Plan = "Silver" | "Gold" | "Platinum";

const equipment = {
  ac: {
    name: "Central AC + Air Handler",
    single: 200,
    prices: { Silver: 200, Gold: 349, Platinum: 499 },
  },
  furnace: {
    name: "Furnace + Central AC",
    single: 250,
    prices: { Silver: 250, Gold: 399, Platinum: 599 },
  },
  gas: {
    name: "Standard Gas Boiler",
    single: 250,
    prices: { Silver: 250, Gold: null, Platinum: null },
  },
  high: {
    name: "High-Efficiency Gas Boiler",
    single: 350,
    prices: { Silver: 350, Gold: null, Platinum: null },
  },
  oil: {
    name: "Oil Boiler",
    single: 350,
    prices: { Silver: 350, Gold: null, Platinum: null },
  },
};

const plans = [
  {
    name: "Silver" as Plan,
    subtitle: "Essential Maintenance",
    visits: 1,
    features: [
      "One annual maintenance visit",
      "Heating or cooling performance inspection",
      "Electrical component inspection",
      "Thermostat operation check",
      "Filter inspection (replacement extra)",
      "Condensate system inspection",
      "Basic maintenance report",
    ],
  },
  {
    name: "Gold" as Plan,
    subtitle: "Complete Comfort",
    visits: 2,
    features: [
      "Two scheduled maintenance visits annually",
      "Standard replacement filters included",
      "Annual combustion analysis where applicable",
      "Flame sensor cleaning where applicable",
      "Standard accessible coil cleaning",
      "Condensate drain cleaning",
      "Electrical and performance testing",
      "Priority scheduling",
      "10% discount on eligible repair labor",
    ],
  },
  {
    name: "Platinum" as Plan,
    subtitle: "Premium Protection",
    visits: 3,
    features: [
      "Three scheduled maintenance visits annually",
      "Standard replacement filters included",
      "Annual combustion analysis where applicable",
      "Flame sensor and burner inspection",
      "Standard accessible coil cleaning",
      "Condensate drain cleaning",
      "Electrical and performance testing",
      "VIP priority scheduling",
      "15% discount on eligible repair labor",
      "One standard diagnostic fee waiver per year",
      "Enhanced equipment condition report",
    ],
  },
];

const equipmentCards = [
  {
    title: "Central Air Conditioning",
    image:
      "https://static.homeguide.com/assets/images/content/homeguide-outdoor-hvac-condenser-unit-on-concrete-pad-next-to-residential-house-wall-thumbnail.jpg",
    description:
      "Professional central AC maintenance including condenser inspections, air handler servicing, refrigerant performance checks, electrical testing, condensate cleaning, and accessible coil cleaning.",
  },
  {
    title: "Heating & Furnaces",
    image:
      "https://www.impressiveinteriordesign.com/wp-content/uploads/2020/05/furnace51.jpg",
    description:
      "Complete furnace maintenance including heating performance testing, flame sensor cleaning, blower inspections, electrical testing, safety control checks, and combustion analysis where applicable.",
  },
  {
    title: "Boilers & Hydronic Heating",
    image:
      "https://static.wixstatic.com/media/0a8ac5_119046c711ab4926941f9b4fe1bbf782~mv2.jpeg",
    description:
      "Professional gas and oil boiler maintenance including burner inspections, system pressure checks, circulator inspections, heating performance testing, and combustion analysis.",
  },
];

const checklist = [
  {
    title: "Electrical System Inspection",
    detail:
      "Inspect accessible electrical connections, contactors, capacitors, motors, and operating controls.",
  },
  {
    title: "Heating Performance",
    detail:
      "Evaluate heating operation, temperature readings, safety controls, and applicable combustion performance.",
  },
  {
    title: "Cooling Performance",
    detail:
      "Inspect operating temperatures, airflow, condensate drainage, and refrigerant performance where appropriate.",
  },
  {
    title: "Airflow & Filtration",
    detail:
      "Inspect filters, blower operation, accessible duct connections, and airflow-related performance.",
  },
  {
    title: "Condensate Drainage",
    detail:
      "Inspect drain pans, traps, pumps, float switches, and accessible condensate piping.",
  },
  {
    title: "System Documentation",
    detail:
      "Document maintenance findings and identify recommended repairs or improvements.",
  },
];

const faq = [
  {
    question: "How often should HVAC equipment be maintained?",
    answer:
      "Most heating and cooling systems benefit from seasonal maintenance. The appropriate frequency depends on equipment type, usage, manufacturer recommendations, and operating conditions.",
  },
  {
    question: "Are replacement filters included?",
    answer:
      "Silver includes filter inspection only. Gold and Platinum include one standard disposable 1-inch filter per scheduled visit, where compatible. Specialty and additional filters are extra.",
  },
  {
    question: "Does maintenance include refrigerant?",
    answer:
      "No. Refrigerant, leak repairs, replacement parts, and major repairs are quoted separately.",
  },
  {
    question: "Do you provide combustion analysis?",
    answer:
      "Yes. Gold and Platinum include one annual combustion analysis for applicable fuel-burning equipment when testing is supported by the equipment design.",
  },
  {
    question: "Can I cover multiple systems?",
    answer:
      "Yes. Multi-system homes and properties with separate boilers, air handlers, condensers, mini-splits, or other equipment receive customized maintenance agreements.",
  },
];

export default function HVACMaintenancePage() {
  const [selectedEquipment, setSelectedEquipment] =
    useState<Equipment>("furnace");

  const currentEquipment = equipment[selectedEquipment];

  function requestPlan(plan: Plan) {
    const price = equipment[selectedEquipment].prices[plan];

    const subject = encodeURIComponent(
      `Maintenance Agreement Request - ${plan}`
    );

    const body = encodeURIComponent(
      `Hello All Pro Climate Controls Corporation,\n\n` +
      `I would like to request an HVAC maintenance agreement.\n\n` +
      `Equipment: ${equipment[selectedEquipment].name}\n` +
      `Plan: ${plan}\n` +
      `Annual Price: ${
        price === null ? "Custom Quote" : `$${price}`
      }\n\n` +
      `Customer Name:\n` +
      `Service Address:\n` +
      `Phone Number:\n` +
      `Additional Equipment:\n\n` +
      `Please contact me to confirm coverage and enrollment.`
    );

    window.location.href =
      `mailto:allproclimatecontrolscorp@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="bg-white text-zinc-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-zinc-950 px-6 py-28 text-white">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <p className="font-bold uppercase tracking-[0.25em] text-red-500">
            All Pro Climate Controls Corporation
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            Professional HVAC
            <span className="block text-red-500">
              Maintenance & Protection
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-300">
            Protect your heating and cooling investment with
            professional preventive maintenance. Our service
            programs help improve reliability, identify potential
            problems, and maintain year-round comfort.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#plans"
              className="rounded-xl bg-red-600 px-8 py-4 font-bold text-white hover:bg-red-700"
            >
              View Maintenance Plans
            </a>

            <a
              href="tel:9144794884"
              className="rounded-xl border border-white/30 px-8 py-4 font-bold text-white hover:bg-white hover:text-black"
            >
              Call (914) 479-4884
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold uppercase tracking-widest text-red-600">
            Preventive HVAC Care
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">
            Professional Maintenance That Protects Your Comfort
          </h2>

          <p className="mt-7 max-w-4xl text-lg leading-8 text-zinc-600">
            Heating and cooling equipment requires regular
            inspection and maintenance to operate reliably.
            Our technicians evaluate system performance,
            inspect accessible components, and identify
            maintenance needs before they become costly problems.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Prevent Breakdowns", "Identify worn or failing components during scheduled service."],
              ["02", "Maintain Efficiency", "Keep equipment clean and operating according to its design."],
              ["03", "Extend Equipment Life", "Support long-term equipment reliability through preventive care."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8"
              >
                <p className="text-4xl font-black text-red-600">
                  {number}
                </p>
                <h3 className="mt-5 text-xl font-bold">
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

      {/* EQUIPMENT PICTURES */}
      <section className="bg-zinc-100 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold uppercase tracking-widest text-red-600">
            Equipment We Maintain
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Complete Heating & Cooling Maintenance
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {equipmentCards.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm"
              >
                <div className="h-56 bg-zinc-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-black">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-zinc-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-zinc-500">
            We also maintain eligible ductless mini-splits,
            heat pumps, dehumidifiers, humidifiers, and
            ventilation equipment. Contact us for a custom quote.
          </p>
        </div>
      </section>

      {/* MEMBERSHIP PLANS */}
      <section id="plans" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-red-600">
              Annual Memberships
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Choose Your Maintenance Plan
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
              Select your equipment below to see the
              available maintenance plans and pricing.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
            <label
              htmlFor="equipment"
              className="mb-3 block font-bold"
            >
              Select Your Equipment
            </label>

            <select
              id="equipment"
              value={selectedEquipment}
              onChange={(e) =>
                setSelectedEquipment(e.target.value as Equipment)
              }
              className="w-full rounded-xl border border-zinc-300 bg-white p-4"
            >
              {Object.entries(equipment).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {plans.map((plan) => {
              const price =
                currentEquipment.prices[plan.name];

              const highlighted = plan.name === "Gold";

              return (
                <div
                  key={plan.name}
                  className={`relative flex flex-col overflow-hidden rounded-3xl border bg-white shadow-lg ${
                    highlighted
                      ? "border-red-600 shadow-red-100"
                      : "border-zinc-200"
                  }`}
                >
                  {highlighted && (
                    <div className="bg-red-600 py-3 text-center text-sm font-black uppercase tracking-widest text-white">
                      Recommended Membership
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-8">
                    <p className="font-black uppercase tracking-widest text-red-600">
                      {plan.name}
                    </p>

                    <h3 className="mt-3 text-2xl font-black">
                      {plan.subtitle}
                    </h3>

                    <p className="mt-7 text-5xl font-black">
                      {price === null
                        ? "Custom"
                        : `$${price}`}
                    </p>

                    <p className="mt-2 text-sm text-zinc-500">
                      {price === null
                        ? "Request an equipment-specific quote"
                        : "Annual membership price"}
                    </p>

                    <div className="my-8 h-px bg-zinc-200" />

                    <p className="mb-5 text-lg font-bold">
                      {plan.visits} Scheduled{" "}
                      {plan.visits === 1 ? "Visit" : "Visits"}
                    </p>

                    <ul className="flex-1 space-y-4">
                      {plan.features.map((feature) => (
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
                      onClick={() => requestPlan(plan.name)}
                      className={`mt-10 rounded-xl px-6 py-4 font-bold text-white ${
                        highlighted
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-zinc-950 hover:bg-zinc-800"
                      }`}
                    >
                      {price === null
                        ? "Request Custom Quote"
                        : "Request This Plan"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm text-zinc-500">
            All prices are subject to equipment verification,
            service eligibility, and final agreement approval.
            Additional equipment is priced separately.
          </p>
        </div>
      </section>

      {/* COMBUSTION ANALYSIS */}
      <section className="bg-zinc-950 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-red-500">
              Advanced Heating Maintenance
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Professional Combustion Analysis
            </h2>

            <p className="mt-7 text-lg leading-8 text-zinc-300">
              Our Gold and Platinum memberships include
              professional combustion analysis for applicable
              fuel-burning heating systems.
            </p>

            <p className="mt-5 leading-8 text-zinc-300">
              Combustion testing helps evaluate burner operation
              and identify performance or safety concerns.
              Measurements are documented and evaluated
              according to equipment requirements.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">
            <h3 className="text-2xl font-black">
              Combustion Testing Includes
            </h3>

            <ul className="mt-8 space-y-5">
              {[
                "Carbon monoxide measurement",
                "Oxygen level measurement",
                "Flue gas temperature",
                "Combustion efficiency assessment",
                "Draft testing when applicable",
                "Burner performance evaluation",
                "Documented analyzer readings",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="font-bold text-red-500">
                    ✓
                  </span>
                  <span className="text-zinc-200">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-zinc-400">
              Testing is performed once annually on compatible
              fuel-burning equipment where appropriate.
            </p>
          </div>
        </div>
      </section>

      {/* MAINTENANCE CHECKLIST */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold uppercase tracking-widest text-red-600">
            Our Maintenance Process
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            What Our Technicians Inspect
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {checklist.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7"
              >
                <p className="text-sm font-black text-red-600">
                  INSPECTION {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-3 text-xl font-black">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-600">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDIVIDUAL SERVICE PRICES */}
      <section className="bg-zinc-100 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-4xl font-black md:text-5xl">
            Individual Maintenance Pricing
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-center text-zinc-600">
            Prefer one-time maintenance instead of an annual
            agreement? We offer individual service visits.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(equipment).map(([key, item]) => (
              <div
                key={key}
                className="rounded-2xl border border-zinc-200 bg-white p-8"
              >
                <h3 className="text-xl font-bold">
                  {item.name}
                </h3>

                <p className="mt-5 text-4xl font-black text-red-600">
                  ${item.single}
                </p>

                <p className="mt-2 text-sm text-zinc-500">
                  Starting price per maintenance service
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PDF BROCHURE */}
      <section className="bg-zinc-950 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="font-bold uppercase tracking-widest text-red-500">
            Maintenance Membership Guide
          </p>

          <h2 className="mt-5 text-3xl font-black md:text-5xl">
            Review Our Maintenance Plans
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">
            Compare membership benefits and discuss the
            right maintenance agreement for your equipment.
          </p>

          <a
            href="/all-pro-maintenance-plans.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-block rounded-xl bg-red-600 px-10 py-4 font-bold text-white hover:bg-red-700"
          >
            View Maintenance Plans PDF
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-4xl font-black md:text-5xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-12 space-y-4">
            {faq.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-zinc-200 bg-zinc-50 p-6"
              >
                <summary className="cursor-pointer text-lg font-bold">
                  {item.question}
                </summary>

                <p className="mt-5 leading-7 text-zinc-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-red-600 px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-black md:text-5xl">
            Keep Your HVAC System Running at Its Best
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8">
            Serving Port Chester, Westchester County,
            Greenwich, and surrounding communities.
            Contact us to schedule maintenance or request
            an annual service agreement.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="tel:9144794884"
              className="rounded-xl bg-zinc-950 px-9 py-4 font-bold text-white"
            >
              Call (914) 479-4884
            </a>

            <a
              href="mailto:allproclimatecontrolscorp@gmail.com"
              className="rounded-xl border border-white px-9 py-4 font-bold text-white"
            >
              Request Maintenance
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
