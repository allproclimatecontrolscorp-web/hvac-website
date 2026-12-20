import type { Metadata } from "next";

import Link from "next/link";

export const metadata: Metadata = {
  title: "Emergency HVAC Repair in Westchester, NY",
  description: "Urgent heating, boiler, air conditioning and heat pump troubleshooting. Call to check availability in Westchester County, NY and surrounding service areas. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/emergency" },
  openGraph: { title: "Emergency HVAC Repair in Westchester, NY | All Pro Climate Controls", description: "Urgent heating, boiler, air conditioning and heat pump troubleshooting. Call to check availability in Westchester County, NY and surrounding service areas. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/emergency", type: "website" },
};

const phone = "9144794884";

const services = [
  {
    icon: "🔥",
    title: "No Heat Emergency",
    description:
      "Emergency troubleshooting and repairs for heating systems that stop working.",
  },
  {
    icon: "♨️",
    title: "Boiler Repair",
    description:
      "Urgent service for steam and hot water boilers, circulation issues, and heating failures.",
  },
  {
    icon: "❄️",
    title: "Air Conditioning Repair",
    description:
      "Emergency AC diagnostics for systems that stop cooling or experience unexpected failures.",
  },
  {
    icon: "🌡️",
    title: "Heat Pump Repair",
    description:
      "Troubleshooting for ducted and ductless heat pumps, including Mitsubishi and Bosch systems.",
  },
  {
    icon: "🛠️",
    title: "Furnace Repair",
    description:
      "Service for ignition failures, blower problems, control boards, and heating interruptions.",
  },
  {
    icon: "⚡",
    title: "HVAC Electrical & Controls",
    description:
      "Diagnostics for thermostats, relays, transformers, motors, and HVAC control failures.",
  },
];

export default function EmergencyHVACPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Emergency announcement */}
      <div className="bg-red-600 px-4 py-3 text-center text-sm font-bold tracking-wide">
        24/7 EMERGENCY HVAC SERVICE — ANY DAY, ANY TIME
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/70 via-slate-950 to-slate-900" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-6 inline-flex rounded-full border border-red-400/40 bg-red-500/10 px-5 py-2 text-sm font-bold text-red-300">
            AVAILABLE 24 HOURS • 7 DAYS A WEEK
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
            Emergency HVAC
            <span className="block text-red-500">
              Repair Services
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
            No heat? AC stopped working? Boiler or furnace
            breakdown? All Pro Climate Controls Corporation
            provides emergency heating and cooling service,
            including nights, weekends, and holidays.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`tel:${phone}`}
              className="rounded-xl bg-red-600 px-9 py-5 text-lg font-extrabold shadow-lg shadow-red-950/40 transition hover:bg-red-500"
            >
              CALL NOW — (914) 479-4884
            </a>

            <a
              href="#emergency-services"
              className="rounded-xl border border-white/25 px-8 py-5 text-lg font-semibold transition hover:bg-white/10"
            >
              View Emergency Services
            </a>
          </div>

          <div className="mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
            {[
              ["24/7", "Emergency Availability"],
              ["7 Days", "Including Weekends"],
              ["Local", "Westchester & Greenwich"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-xl border border-white/10 bg-white/5 p-5"
              >
                <div className="text-2xl font-black text-white">
                  {value}
                </div>
                <div className="mt-1 text-sm text-slate-400">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="emergency-services"
        className="bg-white px-6 py-24 text-slate-900"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-red-600">
              Emergency Repairs
            </p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              HVAC Emergencies We Handle
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-slate-600">
              Professional diagnostics and repair services
              for residential heating and cooling equipment.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 text-4xl">
                  {service.icon}
                </div>
                <h3 className="text-xl font-extrabold">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  {service.description}
                </p>
                <a
                  href={`tel:${phone}`}
                  className="mt-6 inline-block font-bold text-red-600 hover:text-red-700"
                >
                  Call for Emergency Service →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-red-400">
              All Pro Climate Controls
            </p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              When Your HVAC System Fails,
              We're Here to Help.
            </h2>
            <p className="mt-6 leading-relaxed text-slate-300">
              Heating and cooling failures can happen at
              the worst possible time. We provide emergency
              troubleshooting, equipment diagnostics, and
              professional repair services to help restore
              your comfort.
            </p>
            <p className="mt-5 leading-relaxed text-slate-300">
              Whether it's a boiler, furnace, central air
              conditioner, or heat pump, contact our team
              for assistance any day of the week.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900 p-9">
            <h3 className="text-2xl font-black">
              Why Call All Pro?
            </h3>

            <div className="mt-7 space-y-5">
              {[
                "24/7 emergency service availability",
                "Weekends and holidays",
                "Heating and cooling diagnostics",
                "Boiler, furnace, and heat pump service",
                "Residential HVAC repair",
                "Serving Westchester County and nearby Connecticut",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3"
                >
                  <span className="font-black text-green-400">
                    ✓
                  </span>
                  <span className="text-slate-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="bg-slate-900 px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-black md:text-4xl">
            Emergency HVAC Service Areas
          </h2>
          <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-slate-300">
            Port Chester, Rye, Harrison, White Plains,
            Scarsdale, Larchmont, Mamaroneck, Armonk,
            Yonkers, Greenwich, and surrounding communities.
          </p>
          <p className="mt-5 text-sm text-slate-400">
            Emergency dispatch and arrival times depend
            on technician availability and location.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-red-600 px-6 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-black md:text-5xl">
            Need Emergency HVAC Repair?
          </h2>
          <p className="mt-5 text-lg text-red-50">
            Don't wait until the problem gets worse.
            Contact All Pro Climate Controls Corporation
            for emergency service, day or night.
          </p>

          <a
            href={`tel:${phone}`}
            className="mt-9 inline-block rounded-xl bg-white px-10 py-5 text-xl font-black text-red-700 transition hover:bg-slate-100"
          >
            CALL (914) 479-4884
          </a>

          <p className="mt-6 text-sm text-red-100">
            24 Hours a Day • 7 Days a Week • Holidays
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-12 text-center">
        <h3 className="text-xl font-black">
          ALL PRO CLIMATE CONTROLS CORPORATION
        </h3>
        <p className="mt-3 text-slate-400">
          375 Irving Ave, Port Chester, NY
        </p>
        <p className="mt-2">
          <a
            href={`tel:${phone}`}
            className="text-red-400 hover:underline"
          >
            (914) 479-4884
          </a>
        </p>
        <p className="mt-2">
          <a
            href="mailto:allproclimatecontrolscorp@gmail.com"
            className="break-all text-slate-400 hover:underline"
          >
            allproclimatecontrolscorp@gmail.com
          </a>
        </p>
        <div className="mt-7">
          <Link
            href="/"
            className="font-semibold text-white hover:text-red-400"
          >
            ← Back to Home
          </Link>
        </div>
      </footer>
    </main>
  );
}
