import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "HVAC Repair & Diagnostics in Westchester, NY",
  description: "Heating and cooling troubleshooting, airflow diagnostics and equipment repair in Westchester County, NY and surrounding service areas. Call (914) 479-4884.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/services/hvac-repair" },
  openGraph: { title: "HVAC Repair & Diagnostics in Westchester, NY | All Pro Climate Controls", description: "Heating and cooling troubleshooting, airflow diagnostics and equipment repair in Westchester County, NY and surrounding service areas. Call (914) 479-4884.", url: "https://www.allproclimatecontrolscorporation.com/services/hvac-repair", type: "website" },
};

const repairIssues = [
  {
    title: "No Cooling",
    text: "System running but the home is not cooling, weak airflow, warm supply air, or condenser issues.",
    icon: "❄️",
  },
  {
    title: "No Heat",
    text: "Heating system not starting, blowing cold air, failing to maintain temperature, or shutting down.",
    icon: "🔥",
  },
  {
    title: "Refrigerant Problems",
    text: "Low charge, frozen coils, pressure issues, suspected leaks, or poor system performance.",
    icon: "🧊",
  },
  {
    title: "Electrical Faults",
    text: "Capacitors, contactors, motors, control boards, disconnects, wiring, and other electrical concerns.",
    icon: "⚡",
  },
  {
    title: "Thermostat Issues",
    text: "Incorrect operation, communication problems, control setup, or thermostat replacement.",
    icon: "🌡️",
  },
  {
    title: "Drain & Water Problems",
    text: "Clogged condensate drains, overflowing pans, float switches, leaks, and drainage failures.",
    icon: "💧",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Listen",
    text: "We start with what you are experiencing and when the problem began.",
  },
  {
    number: "02",
    title: "Diagnose",
    text: "We inspect the system and test the components related to the failure.",
  },
  {
    number: "03",
    title: "Explain",
    text: "We explain what we found and what repair options make sense.",
  },
  {
    number: "04",
    title: "Repair",
    text: "Approved repairs are completed with attention to operation, safety, and workmanship.",
  },
];

export default function HVACRepairPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-24 pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(220,38,38,0.28),transparent_30%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-black to-black" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-5xl">

            <div className="inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-600/10 px-5 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
              <span className="text-sm font-black uppercase tracking-[4px] text-red-400">
                HVAC Repair & Diagnostics
              </span>
            </div>

            <h1 className="mt-8 text-5xl font-black leading-[1.02] md:text-7xl lg:text-8xl">
              Find the Problem.
              <span className="block text-red-600">
                Fix It Properly.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-300 md:text-xl">
              When your HVAC system stops working correctly, the first step
              should be a proper diagnosis. All Pro Climate Controls provides
              professional troubleshooting and repair for heating and cooling
              systems throughout Westchester County and surrounding areas.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:9144794884"
                className="rounded-xl bg-red-600 px-8 py-4 text-center text-lg font-black shadow-xl shadow-red-950/40 transition hover:-translate-y-1 hover:bg-red-700"
              >
                Call for HVAC Repair
              </a>

              <Link
                href="/estimate"
                className="rounded-xl border border-white/20 bg-white/5 px-8 py-4 text-center text-lg font-black backdrop-blur transition hover:bg-white hover:text-black"
              >
                Request Service
              </Link>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-[3px] text-gray-500">
                  Approach
                </p>
                <p className="mt-2 text-xl font-black">
                  Diagnose First
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-[3px] text-gray-500">
                  Service
                </p>
                <p className="mt-2 text-xl font-black">
                  Heating & Cooling
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-[3px] text-gray-500">
                  Coverage
                </p>
                <p className="mt-2 text-xl font-black">
                  Westchester County
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COMMON PROBLEMS */}
      <section className="border-y border-white/10 bg-zinc-950 px-6 py-28">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-4xl">
            <p className="font-black uppercase tracking-[4px] text-red-500">
              What We Repair
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
              HVAC problems can look simple.
              <span className="block text-gray-500">
                The cause often isn't.
              </span>
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
              We focus on finding the actual cause of the problem instead of
              immediately guessing at parts or recommending replacement.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {repairIssues.map((issue) => (
              <div
                key={issue.title}
                className="group rounded-3xl border border-white/10 bg-black p-8 transition duration-300 hover:-translate-y-2 hover:border-red-600/50"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600/10 text-3xl ring-1 ring-red-500/20">
                  {issue.icon}
                </div>

                <h3 className="mt-6 text-2xl font-black">
                  {issue.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {issue.text}
                </p>

                <div className="mt-7 h-px w-12 bg-red-600 transition-all duration-300 group-hover:w-24" />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* DIAGNOSTIC PROCESS */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">

            <div className="lg:sticky lg:top-44">
              <p className="font-black uppercase tracking-[4px] text-red-500">
                Our Repair Process
              </p>

              <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
                We don't want to just make it run.
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
                We want to understand why the system failed, explain the
                condition clearly, and perform the approved repair with proper
                workmanship.
              </p>

              <div className="mt-8 rounded-2xl border border-red-900/30 bg-red-950/20 p-6">
                <p className="text-sm font-black uppercase tracking-[3px] text-red-400">
                  Important
                </p>

                <p className="mt-3 leading-7 text-gray-300">
                  Some HVAC failures require additional testing after the first
                  issue is corrected. We explain what is visible and testable at
                  the time of service.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="group grid gap-6 rounded-3xl border border-white/10 bg-zinc-950 p-7 transition hover:border-red-600/40 sm:grid-cols-[90px_1fr]"
                >
                  <div className="text-5xl font-black text-red-600">
                    {step.number}
                  </div>

                  <div>
                    <h3 className="text-2xl font-black">
                      {step.title}
                    </h3>

                    <p className="mt-3 max-w-xl leading-7 text-gray-400">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* REPAIR VS REPLACEMENT */}
      <section className="bg-zinc-950 px-6 py-28">
        <div className="mx-auto max-w-7xl">

          <div className="rounded-[32px] border border-white/10 bg-black p-8 md:p-12 lg:p-16">

            <div className="max-w-4xl">
              <p className="font-black uppercase tracking-[4px] text-red-500">
                Repair or Replace?
              </p>

              <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
                A breakdown doesn't automatically mean you need new equipment.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">

              <div className="rounded-3xl border border-white/10 bg-zinc-950 p-8">
                <div className="mb-5 inline-flex rounded-full bg-white/5 px-4 py-2 text-sm font-black uppercase tracking-[2px] text-gray-300">
                  Repair
                </div>

                <h3 className="text-3xl font-black">
                  Repair may be the right choice when...
                </h3>

                <div className="mt-7 space-y-4 text-gray-400">
                  <p>✓ The equipment is otherwise in reasonable condition.</p>
                  <p>✓ The repair can restore reliable operation.</p>
                  <p>✓ Major failures are not becoming repetitive.</p>
                  <p>✓ Replacement does not provide enough benefit yet.</p>
                </div>
              </div>

              <div className="rounded-3xl border border-red-900/40 bg-gradient-to-br from-red-950/30 to-zinc-950 p-8">
                <div className="mb-5 inline-flex rounded-full bg-red-600/10 px-4 py-2 text-sm font-black uppercase tracking-[2px] text-red-400">
                  Replacement
                </div>

                <h3 className="text-3xl font-black">
                  Replacement may make sense when...
                </h3>

                <div className="mt-7 space-y-4 text-gray-400">
                  <p>✓ The equipment is aging and becoming unreliable.</p>
                  <p>✓ Major repair costs are increasing.</p>
                  <p>✓ Performance or comfort remains poor.</p>
                  <p>✓ A planned upgrade provides better long-term value.</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* TYPES OF SYSTEMS */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-black uppercase tracking-[4px] text-red-500">
              Systems We Service
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              Heating. Cooling. Comfort.
            </h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Central Air Conditioning",
              "Heat Pumps",
              "Boilers",
              "Hydronic Systems",
              "Mini Splits",
              "Commercial HVAC",
            ].map((system) => (
              <div
                key={system}
                className="rounded-2xl border border-white/10 bg-zinc-950 px-6 py-6 text-center font-black transition hover:border-red-600/40"
              >
                {system}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* EMERGENCY STRIP */}
      <section className="border-y border-red-900/30 bg-red-950/20 px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
              HVAC Problem Right Now?
            </p>

            <p className="mt-2 text-2xl font-black">
              Call All Pro and tell us what your system is doing.
            </p>
          </div>

          <a
            href="tel:9144794884"
            className="shrink-0 rounded-xl bg-red-600 px-8 py-4 text-center font-black shadow-xl shadow-red-950/30 transition hover:bg-red-700"
          >
            📞 914-479-4884
          </a>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-28">
        <div className="mx-auto max-w-5xl text-center">

          <p className="font-black uppercase tracking-[4px] text-red-500">
            Professional HVAC Repair
          </p>

          <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
            Let's figure out what's actually wrong.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Contact All Pro Climate Controls for professional heating and
            cooling diagnostics and repair.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <a
              href="tel:9144794884"
              className="rounded-xl bg-red-600 px-8 py-4 font-black transition hover:-translate-y-1 hover:bg-red-700"
            >
              Call for Service
            </a>

            <Link
              href="/estimate"
              className="rounded-xl border border-white/20 px-8 py-4 font-black transition hover:bg-white hover:text-black"
            >
              Request Service Online
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}