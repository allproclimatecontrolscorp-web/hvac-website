import Link from "next/link";

const services = [
  {
    title: "Central AC Installation",
    description:
      "Professional central air conditioning installation, replacement, repair, and maintenance.",
    href: "/services/air-conditioning",
  },
  {
    title: "Boilers & Hydronic Heat",
    description:
      "Boiler replacement, repair, hydronic piping, zoning, pumps, controls, and maintenance.",
    href: "/services/boilers",
  },
  {
    title: "Heat Pump Systems",
    description:
      "High-efficiency heat pump installation, replacement, service, and hybrid heating solutions.",
    href: "/services/heat-pumps",
  },
  {
    title: "Mini Split Systems",
    description:
      "Single-zone and multi-zone ductless heating and cooling solutions.",
    href: "/services/mini-splits",
  },
  {
    title: "Water Heaters",
    description:
      "Water heater installation, replacement, troubleshooting, and maintenance.",
    href: "/services/water-heaters",
  },
  {
    title: "Commercial HVAC",
    description:
      "Professional commercial and light-commercial heating and cooling solutions.",
    href: "/services/commercial-hvac",
  },
];

const projects = [
  "/hero1.jpg",
  "/hero2.jpg",
  "/hero3.jpg",
  "/hero4.jpg",
  "/hero5.jpg",
  "/hero6.jpg",
];

export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <section
        className="relative min-h-screen overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/hero1.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/40" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(220,38,38,0.35),transparent_35%)]" />

        <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-24 pt-52">

          <div className="max-w-5xl">

            <p className="inline-flex rounded-full border border-red-500/40 bg-red-600/10 px-5 py-2 text-sm font-black tracking-[4px] text-red-400">
              WESTCHESTER COUNTY HVAC EXPERTS
            </p>

            <h1 className="mt-8 max-w-5xl text-5xl font-black leading-[1.05] md:text-7xl lg:text-8xl">
              Luxury HVAC Work
              <span className="block text-red-600">
                for Homes That Demand Better.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-300 md:text-xl">
              Premium heating, cooling, boilers, heat pumps, mini splits,
              water heaters, refrigeration, and commercial HVAC services
              throughout Westchester County.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">

              <Link
                href="/estimate"
                className="rounded-xl bg-red-600 px-8 py-4 text-center text-lg font-black text-white shadow-2xl shadow-red-900/40 transition hover:-translate-y-1 hover:bg-red-700"
              >
                Get a Free Estimate
              </Link>

              <a
                href="tel:9144794884"
                className="rounded-xl border border-white/30 bg-white/10 px-8 py-4 text-center text-lg font-black backdrop-blur transition hover:bg-white hover:text-black"
              >
                📞 Call 914-479-4884
              </a>

              <Link
                href="/financing"
                className="rounded-xl border border-red-600/60 bg-red-950/30 px-8 py-4 text-center text-lg font-black text-red-300 transition hover:bg-red-600 hover:text-white"
              >
                Financing Options
              </Link>

            </div>

            <div className="mt-14 grid max-w-5xl gap-4 sm:grid-cols-3">

              <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-xl">
                <div className="text-2xl">⭐⭐⭐⭐⭐</div>
                <p className="mt-3 text-xl font-black">
                  Five-Star Service
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  Trusted by homeowners throughout the area.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-xl">
                <div className="text-3xl">🚨</div>
                <p className="mt-3 text-xl font-black">
                  Emergency Service
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  Help when heating or cooling problems cannot wait.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-xl">
                <div className="text-3xl">🛠️</div>
                <p className="mt-3 text-xl font-black">
                  Premium Installations
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  Clean workmanship and carefully planned systems.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="scroll-mt-40 px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">

          <p className="font-black tracking-[4px] text-red-500">
            OUR SERVICES
          </p>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

            <h2 className="max-w-4xl text-4xl font-black leading-tight md:text-6xl">
              Complete comfort solutions for your home or business.
            </h2>

            <Link
              href="/estimate"
              className="font-black text-red-500 transition hover:text-red-400"
            >
              Request an Estimate →
            </Link>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (
              <Link
                href={service.href}
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 p-8 shadow-2xl shadow-black transition duration-300 hover:-translate-y-2 hover:border-red-600/60"
              >

                <div className="absolute right-6 top-5 text-5xl font-black text-white/[0.03]">
                  0{index + 1}
                </div>

                <div className="mb-8 h-1 w-12 bg-red-600 transition-all duration-300 group-hover:w-24" />

                <h3 className="text-2xl font-black">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {service.description}
                </p>

                <p className="mt-8 font-black text-red-500">
                  Explore Service →
                </p>

              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* WHY ALL PRO */}
      <section className="border-y border-white/10 bg-zinc-950 px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="font-black tracking-[4px] text-red-500">
              WHY CHOOSE ALL PRO
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
              Your HVAC system should look as good as it performs.
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
              We focus on clean installations, professional diagnostics,
              clear communication, and HVAC solutions designed around the
              property rather than taking a one-size-fits-all approach.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                href="/owner"
                className="rounded-xl bg-red-600 px-7 py-4 font-black transition hover:bg-red-700"
              >
                Meet the Owner
              </Link>

              <Link
                href="/financing"
                className="rounded-xl border border-white/20 px-7 py-4 font-black transition hover:bg-white hover:text-black"
              >
                Financing Options
              </Link>

            </div>
          </div>

          <div className="space-y-4">

            {[
              "Residential & Light Commercial HVAC",
              "Heating & Cooling Diagnostics",
              "Clean Equipment Installations",
              "Boilers, Heat Pumps & Mini Splits",
              "Maintenance & System Protection",
              "Emergency HVAC Service",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black p-5 text-lg font-bold"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600/20 text-red-500">
                  ✓
                </div>

                {item}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-40 px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">

          <p className="font-black tracking-[4px] text-red-500">
            OUR WORK
          </p>

          <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

            <h2 className="text-4xl font-black md:text-6xl">
              Recent HVAC Projects
            </h2>

            <p className="max-w-xl text-gray-400">
              Real installation and service work completed by All Pro Climate
              Controls.
            </p>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((img, index) => (
              <div
                key={img}
                className="group relative h-80 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
              >
                <img
                  src={img}
                  alt={`All Pro Climate Controls HVAC project ${index + 1}`}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70" />

                <div className="absolute bottom-5 left-5">
                  <p className="text-sm font-black uppercase tracking-[2px] text-white">
                    All Pro Project
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* FINANCING CTA */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-red-900/40 bg-gradient-to-br from-red-950/60 via-zinc-950 to-black p-10 md:p-16">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <div>
              <p className="font-black tracking-[4px] text-red-500">
                FLEXIBLE PAYMENT OPTIONS
              </p>

              <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
                Upgrade your comfort without putting everything off.
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
                Financing options may be available for qualifying HVAC
                replacements and installations.
              </p>
            </div>

            <div className="lg:text-right">
              <Link
                href="/financing"
                className="inline-block rounded-xl bg-red-600 px-9 py-5 text-lg font-black transition hover:-translate-y-1 hover:bg-red-700"
              >
                Explore Financing
              </Link>

              <p className="mt-4 text-xs leading-6 text-gray-500">
                Financing is subject to lender approval, eligibility,
                program availability, and applicable terms.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* REVIEWS */}
      <section
        id="reviews"
        className="scroll-mt-40 border-y border-white/10 bg-zinc-950 px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">

          <p className="font-black tracking-[4px] text-red-500">
            CUSTOMER REVIEWS
          </p>

          <h2 className="mt-4 max-w-4xl text-4xl font-black md:text-6xl">
            Trusted by homeowners throughout Westchester.
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {[
              "Professional, clean, and very knowledgeable.",
              "Fast response and honest explanation.",
              "Very neat installation and excellent communication.",
            ].map((review) => (
              <div
                key={review}
                className="rounded-3xl border border-white/10 bg-black p-8"
              >
                <div className="text-xl">⭐⭐⭐⭐⭐</div>

                <p className="mt-5 text-lg leading-8 text-gray-300">
                  “{review}”
                </p>

                <div className="mt-7 h-px bg-white/10" />

                <p className="mt-5 text-sm font-black uppercase tracking-[2px] text-gray-500">
                  All Pro Customer
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-red-700 px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="font-black tracking-[4px] text-red-200">
              READY TO GET STARTED?
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
              Let's talk about your HVAC project.
            </h2>

            <p className="mt-6 max-w-2xl text-xl text-red-100">
              Request service, schedule an estimate, or speak directly with
              All Pro Climate Controls.
            </p>
          </div>

          <div className="rounded-3xl bg-black p-8 shadow-2xl">

            <p className="text-2xl font-black">
              All Pro Climate Controls Corp.
            </p>

            <p className="mt-2 text-sm uppercase tracking-[3px] text-red-500">
              Heating • Cooling • Refrigeration
            </p>

            <div className="mt-7 space-y-4 text-lg text-gray-300">
              <p>📞 914-479-4884</p>
              <p>✉️ allproclimatecontrolscorp@gmail.com</p>
              <p>📍 Westchester County, New York</p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">

              <a
                href="tel:9144794884"
                className="rounded-xl bg-red-600 px-7 py-4 text-center font-black transition hover:bg-red-700"
              >
                Call Now
              </a>

              <Link
                href="/estimate"
                className="rounded-xl border border-white/30 px-7 py-4 text-center font-black transition hover:bg-white hover:text-black"
              >
                Free Estimate
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* MOBILE CALL BUTTON */}
      <a
        href="tel:9144794884"
        className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-red-400/30 bg-red-600 py-4 text-center text-lg font-black shadow-2xl md:hidden"
      >
        📞 Call All Pro
      </a>

    </main>
  );
}