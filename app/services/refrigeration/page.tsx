
"use client";

import { useState } from "react";

const PHONE = "9144794884";
const EMAIL = "allproclimatecontrolscorp@gmail.com";

const services = [
  {
    title: "Walk-In Cooler Diagnostics",
    category: "Commercial Cooling",
    image:
      "https://media-cdn.micro-matic.com/v-639034496033676718/3f/e1/b6b7-9fb8-4042-bba5-2c97e7576e9b/Walk-in_Cooler_Isolated-Reversed.jpg",
    description:
      "Evaluation of walk-in coolers experiencing poor cooling, temperature fluctuations, unusual operation, or equipment faults.",
    features: [
      "Temperature and thermostat diagnostics",
      "Condenser and evaporator inspection",
      "Compressor and fan motor testing",
      "Refrigerant system evaluation",
      "Repair recommendations",
    ],
  },
  {
    title: "Walk-In Freezer Evaluation",
    category: "Low-Temperature Systems",
    image:
      "https://static.wixstatic.com/media/333b19_999427cdff084e7b8173a8bd32d8ee6b~mv2.jpg/v1/crop/x_1%2Cy_505%2Cw_3021%2Ch_3021/fill/w_824%2Ch_824%2Cfp_0.50_0.50%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Sylvan%20Lake%207.jpg",
    description:
      "Initial assessment of walk-in freezer performance, airflow, electrical components, and defrost-related problems.",
    features: [
      "Temperature troubleshooting",
      "Defrost system evaluation",
      "Evaporator fan inspection",
      "Electrical component testing",
      "Specialized repair referrals when needed",
    ],
  },
  {
    title: "Reach-In Refrigerators",
    category: "Restaurant Refrigeration",
    image:
      "https://mobileimages.lowes.com/productimages/1442adf8-dd23-43c5-b61a-8557fdd0e5c7/67718007.jpeg?size=pdhism",
    description:
      "Select diagnostics and repair services for commercial reach-in refrigerators, upright cabinets, and similar refrigeration equipment.",
    features: [
      "Cooling performance evaluation",
      "Thermostat and sensor testing",
      "Fan and compressor diagnostics",
      "Condenser coil inspection",
      "Select electrical and mechanical repairs",
    ],
  },
  {
    title: "Commercial Freezers",
    category: "Refrigeration Equipment",
    image:
      "https://assets.katomcdn.com/q_auto%2Cf_auto/v1706090685/products/476/763-MR49/763-mr49.jpg",
    description:
      "Equipment assessment and selected service for commercial freezer cabinets, subject to system design and repair requirements.",
    features: [
      "Electrical troubleshooting",
      "Cooling system inspection",
      "Door gasket evaluation",
      "Defrost component checks",
      "Repair feasibility assessment",
    ],
  },
  {
    title: "Commercial Cooler Maintenance",
    category: "Preventive Service",
    image:
      "https://jmcequipment.net/uploads/categories/1766409639_2f284081-4c38-4551-a4c6-04c0ed9d52a3.jpeg",
    description:
      "Preventive maintenance inquiries for commercial cooling equipment, focused on airflow, cleanliness, electrical components, and system operation.",
    features: [
      "Condenser coil cleaning",
      "Fan motor inspection",
      "Electrical connection checks",
      "Temperature control verification",
      "Equipment condition reporting",
    ],
  },
  {
    title: "Refrigeration Diagnostics",
    category: "Technical Troubleshooting",
    image:
      "https://static.wixstatic.com/media/c273a2_513a28b35a404910a2bc322fddee8478~mv2.png/v1/fill/w_1536%2Ch_1024%2Cal_c/c273a2_513a28b35a404910a2bc322fddee8478~mv2.png",
    description:
      "Diagnostic inquiries for selected commercial refrigeration systems involving electrical, mechanical, and refrigerant circuit problems.",
    features: [
      "Compressor electrical testing",
      "Refrigerant circuit evaluation",
      "Temperature and pressure measurements",
      "Leak detection where appropriate",
      "Clear repair recommendations",
    ],
  },
];

const issues: Record<
  string,
  {
    title: string;
    description: string;
    checks: string[];
  }
> = {
  cooling: {
    title: "Refrigerator Not Cooling",
    description:
      "Poor cooling can result from airflow restrictions, failed components, controls, or refrigerant circuit problems.",
    checks: [
      "Cabinet temperature",
      "Condenser and evaporator airflow",
      "Compressor operation",
      "Thermostat and sensor performance",
      "System operating conditions",
    ],
  },
  ice: {
    title: "Excessive Frost or Ice",
    description:
      "Frost buildup can be related to defrost problems, air infiltration, airflow issues, or other system faults.",
    checks: [
      "Defrost controls",
      "Evaporator fan operation",
      "Door gaskets",
      "Coil condition",
      "Temperature sensors",
    ],
  },
  compressor: {
    title: "Compressor Not Starting",
    description:
      "A compressor that will not start may have an electrical, control, overload, or mechanical problem.",
    checks: [
      "Supply voltage",
      "Starting components",
      "Contactors and controls",
      "Motor windings",
      "Safety devices",
    ],
  },
  maintenance: {
    title: "Preventive Maintenance",
    description:
      "Routine inspections and cleaning can help identify problems before they become costly failures.",
    checks: [
      "Condenser cleanliness",
      "Fan operation",
      "Electrical components",
      "Temperature control",
      "General equipment condition",
    ],
  },
};

const faqs = [
  {
    q: "Do you service commercial refrigeration equipment?",
    a: "We accept inquiries for selected commercial refrigeration diagnostics, maintenance, and repairs. Availability depends on the equipment and work required.",
  },
  {
    q: "Do you repair walk-in coolers?",
    a: "We can review the equipment model and symptoms to determine whether the requested diagnostic or repair work is within our current service capabilities.",
  },
  {
    q: "Why is my refrigerator running but not cooling?",
    a: "Possible causes include dirty condenser coils, failed fans, temperature controls, compressor problems, or refrigerant system faults.",
  },
  {
    q: "Can you repair refrigerant leaks?",
    a: "We evaluate refrigerant circuit problems on selected equipment and determine whether leak detection and repair are appropriate for the system.",
  },
  {
    q: "Do you offer emergency refrigeration service?",
    a: "Service appointments depend on availability. Please call to discuss your equipment and the urgency of the problem.",
  },
  {
    q: "What information should I provide?",
    a: "The manufacturer, model number, equipment type, current temperature, and symptoms help us evaluate your service request.",
  },
];

function ServiceImage({
  src,
  title,
  height = "h-64",
}: {
  src: string;
  title: string;
  height?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`${height} overflow-hidden bg-zinc-200`}
    >
      {failed ? (
        <div className="flex h-full items-center justify-center bg-zinc-900 p-6 text-center text-xl font-black text-white">
          {title}
        </div>
      ) : (
        <img
          src={src}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function RefrigerationPage() {
  const [issue, setIssue] = useState("cooling");
  const selected = issues[issue];

  function requestService(service: string) {
    const subject = encodeURIComponent(
      `Refrigeration Service Inquiry - ${service}`
    );

    const body = encodeURIComponent(
      `Hello All Pro Climate Controls Corporation,\n\n` +
        `I would like to inquire about ${service}.\n\n` +
        `Business Name:\nContact Name:\nPhone:\n` +
        `Service Address:\nEquipment Type:\n` +
        `Manufacturer:\nModel Number:\n` +
        `Current Temperature:\nProblem Description:\n\nThank you.`
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <main className="bg-white text-zinc-950">
      {/* HERO */}
      <section className="bg-zinc-950 px-6 py-24 text-white md:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-red-500">
            All Pro Climate Controls Corporation
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            Commercial Refrigeration
            <span className="block text-red-500">
              Diagnostics & Service
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-300">
            Selected commercial refrigeration diagnostics,
            maintenance, and repair services for local businesses.
            From cooling performance issues to electrical and
            mechanical troubleshooting, we evaluate your equipment
            and help determine the appropriate next steps.
          </p>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-zinc-400">
            Service availability depends on equipment type,
            system configuration, and repair requirements.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-xl bg-red-600 px-8 py-4 font-bold hover:bg-red-700"
            >
              Explore Services
            </a>

            <a
              href={`tel:${PHONE}`}
              className="rounded-xl border border-zinc-600 px-8 py-4 font-bold hover:bg-white hover:text-black"
            >
              Call (914) 479-4884
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-600">
            Refrigeration Service Inquiries
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black md:text-5xl">
            Cooling Equipment Troubleshooting for Local Businesses
          </h2>

          <p className="mt-7 max-w-4xl text-lg leading-8 text-zinc-600">
            Commercial refrigeration systems depend on reliable
            compressors, controls, fans, and refrigerant circuits.
            When problems develop, identifying the cause is
            essential before deciding on repairs.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Equipment Evaluation",
                description:
                  "Review the equipment type, symptoms, and service requirements.",
              },
              {
                number: "02",
                title: "Targeted Diagnostics",
                description:
                  "Evaluate relevant electrical, mechanical, and cooling components.",
              },
              {
                number: "03",
                title: "Repair Recommendations",
                description:
                  "Discuss practical next steps, including specialized service when needed.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8"
              >
                <p className="text-4xl font-black text-red-600">
                  {item.number}
                </p>

                <h3 className="mt-5 text-xl font-black">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-zinc-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES AND PICTURES */}
      <section
        id="services"
        className="bg-zinc-100 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-600">
            Refrigeration Equipment
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Explore Our Refrigeration Services
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
            Contact us with your equipment details to confirm
            diagnostic, maintenance, or repair availability.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <ServiceImage
                  src={service.image}
                  title={service.title}
                />

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-black uppercase tracking-widest text-red-600">
                    {service.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-black">
                    {service.title}
                  </h3>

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
                    onClick={() =>
                      requestService(service.title)
                    }
                    className="mt-9 rounded-xl bg-zinc-950 px-6 py-4 font-bold text-white hover:bg-red-600"
                  >
                    Check Service Availability
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL DIAGNOSTICS */}
      <section className="bg-zinc-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-500">
            Technical Diagnostics
          </p>

          <h2 className="mt-5 max-w-5xl text-4xl font-black md:text-6xl">
            Identify the Problem.
            <span className="block text-red-500">
              Understand the Solution.
            </span>
          </h2>

          <p className="mt-7 max-w-4xl text-lg leading-8 text-zinc-300">
            Refrigeration equipment contains many of the same
            fundamental mechanical and electrical components
            found in HVAC systems, but operating conditions
            and control requirements can be different.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Electrical Diagnostics",
                text: "Compressors, contactors, motors, capacitors, relays, and temperature controls.",
              },
              {
                title: "Refrigerant Circuit Evaluation",
                text: "Pressure and temperature measurements, refrigerant flow, and leak assessment where appropriate.",
              },
              {
                title: "Cooling Performance",
                text: "Airflow, condenser cleanliness, evaporator condition, and operating temperatures.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8"
              >
                <h3 className="text-xl font-black">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE DIAGNOSTIC SELECTOR */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-600">
            Refrigeration Troubleshooting
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            What Problem Are You Experiencing?
          </h2>

          <div className="mt-10 flex flex-wrap gap-3">
            {[
              ["cooling", "Not Cooling"],
              ["ice", "Frost or Ice Buildup"],
              ["compressor", "Compressor Won't Start"],
              ["maintenance", "Maintenance"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setIssue(key)}
                className={`rounded-xl px-6 py-3 font-bold transition ${
                  issue === key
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
                Possible Diagnostic Approach
              </p>

              <h3 className="mt-4 text-3xl font-black">
                {selected.title}
              </h3>

              <p className="mt-6 leading-8 text-zinc-300">
                {selected.description}
              </p>

              <button
                type="button"
                onClick={() =>
                  requestService(selected.title)
                }
                className="mt-8 rounded-xl bg-red-600 px-8 py-4 font-bold hover:bg-red-700"
              >
                Inquire About Diagnostics
              </button>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
              <h4 className="text-xl font-black">
                Components to Evaluate
              </h4>

              <ul className="mt-7 space-y-5">
                {selected.checks.map((item) => (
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

          <p className="mt-5 text-sm text-zinc-500">
            This tool provides general information and does
            not replace an on-site diagnosis.
          </p>
        </div>
      </section>

      {/* MAINTENANCE */}
      <section className="bg-zinc-100 px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="font-black uppercase tracking-widest text-red-600">
              Preventive Maintenance
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-5xl">
              Protect Your Cooling Equipment
            </h2>

            <p className="mt-7 text-lg leading-8 text-zinc-600">
              Refrigeration equipment often operates for
              extended periods. Dirty condenser coils, poor
              airflow, worn fan motors, and control problems
              can reduce system performance.
            </p>

            <p className="mt-5 leading-8 text-zinc-600">
              We accept inquiries for selected commercial
              refrigeration maintenance services based on
              equipment type and accessibility.
            </p>

            <button
              type="button"
              onClick={() =>
                requestService(
                  "Commercial Refrigeration Maintenance"
                )
              }
              className="mt-8 rounded-xl bg-red-600 px-8 py-4 font-bold text-white hover:bg-red-700"
            >
              Request Maintenance Information
            </button>
          </div>

          <div className="rounded-3xl bg-zinc-950 p-9 text-white">
            <h3 className="text-2xl font-black">
              Typical Maintenance Items
            </h3>

            <ul className="mt-8 space-y-4">
              {[
                "Inspect condenser coil condition",
                "Clean accessible condenser coils",
                "Check fan motor operation",
                "Inspect electrical components",
                "Evaluate temperature controls",
                "Inspect accessible refrigerant piping",
                "Check door gaskets and seals",
                "Inspect evaporator condition",
                "Verify equipment operation",
                "Document findings and recommendations",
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

            <p className="mt-8 text-sm text-zinc-400">
              Actual maintenance scope depends on the
              equipment and agreed service work.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE PROCESS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-black uppercase tracking-widest text-red-600">
            How It Works
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            A Straightforward Service Process
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "01",
                "Contact Us",
                "Tell us about your equipment and the problem.",
              ],
              [
                "02",
                "Equipment Review",
                "We review the model, symptoms, and service requirements.",
              ],
              [
                "03",
                "Confirm Availability",
                "We determine whether the work is within our service capabilities.",
              ],
              [
                "04",
                "Service & Recommendations",
                "For accepted jobs, we evaluate the equipment and discuss next steps.",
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

      {/* FAQ */}
      <section className="bg-zinc-100 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <p className="text-center font-black uppercase tracking-widest text-red-600">
            Questions & Answers
          </p>

          <h2 className="mt-4 text-center text-4xl font-black md:text-5xl">
            Refrigeration FAQs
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
            Need Refrigeration Equipment Evaluated?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8">
            Contact All Pro Climate Controls Corporation
            to discuss your commercial refrigeration equipment.
            We serve Port Chester, Westchester County,
            Greenwich, and surrounding communities.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm text-red-100">
            Refrigeration services are offered selectively
            based on equipment and job requirements.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${PHONE}`}
              className="rounded-xl bg-zinc-950 px-9 py-4 font-bold hover:bg-zinc-800"
            >
              Call (914) 479-4884
            </a>

            <button
              type="button"
              onClick={() =>
                requestService(
                  "Commercial Refrigeration Consultation"
                )
              }
              className="rounded-xl border border-white px-9 py-4 font-bold hover:bg-white hover:text-red-600"
            >
              Send a Service Inquiry
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
