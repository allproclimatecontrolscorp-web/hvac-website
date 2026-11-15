import Link from "next/link";

export const metadata = {
  title: "Mini Split Services | All Pro Climate Controls",
  description:
    "Professional mini split installation, replacement, repair and maintenance in Westchester County, NY.",
};

export default function MiniSplitsPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="px-6 pb-24 pt-40">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-black uppercase tracking-[4px] text-red-500">
            Mini Split Systems
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            Efficient Comfort
            <span className="block text-red-600">
              Without Traditional Ductwork.
            </span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-400">
            All Pro Climate Controls provides professional ductless mini split
            installation, replacement, repair, and maintenance for homes and
            businesses throughout Westchester County and surrounding areas.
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
            Ductless Solutions
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Complete Mini Split Services
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2">

            {[
              "Single-Zone Mini Split Installation",
              "Multi-Zone Mini Split Systems",
              "Mini Split Replacement",
              "Mini Split Repair & Diagnostics",
              "Heat Pump Mini Split Systems",
              "Line Set Installation",
              "Condensate Drain Solutions",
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

      {/* INSTALLATION / REPAIR */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">

          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-9">
            <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
              Mini Split Installation
            </p>

            <h2 className="mt-4 text-3xl font-black">
              Zoned Comfort Where You Need It
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              Mini splits can provide efficient heating and cooling for
              bedrooms, additions, offices, finished basements, and spaces
              where traditional ductwork may not be practical.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-9">
            <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
              Mini Split Repair
            </p>

            <h2 className="mt-4 text-3xl font-black">
              System Not Heating or Cooling?
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              We diagnose mini split performance issues including temperature
              problems, drainage concerns, electrical faults, refrigerant
              issues, and control problems before recommending a solution.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-5xl rounded-3xl border border-red-900/40 bg-gradient-to-br from-red-950/50 to-zinc-950 p-10 text-center md:p-16">

          <h2 className="text-4xl font-black md:text-5xl">
            Interested in a Mini Split System?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-300">
            Contact All Pro Climate Controls to discuss installation,
            replacement, or service for your ductless system.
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