
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "HVAC Financing \u2014 Coming Soon",
  description: "Information about future financing options for HVAC projects. Financing is not currently available.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/financing" },
  openGraph: { title: "HVAC Financing \u2014 Coming Soon | All Pro Climate Controls", description: "Information about future financing options for HVAC projects. Financing is not currently available.", url: "https://www.allproclimatecontrolscorporation.com/financing", type: "website" },
};

const services = [
  {
    number: "01",
    title: "Heating & Cooling",
    description:
      "Upgrade your home's heating and air conditioning with professionally installed, energy-efficient comfort systems.",
  },
  {
    number: "02",
    title: "Heat Pumps & Mini-Splits",
    description:
      "Discover modern cold-climate heat pumps, ductless mini-splits, and high-performance heating and cooling technology.",
  },
  {
    number: "03",
    title: "Complete HVAC Replacements",
    description:
      "Plan your next major HVAC installation with expert recommendations, quality equipment, and professional workmanship.",
  },
];

export default function FinancingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-white">

      {/* HERO */}
      <section className="relative isolate overflow-hidden px-5 pb-24 pt-40 sm:px-8 md:pb-32 md:pt-48">

        {/* AMBIENT BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-red-700/20 blur-[150px]" />
          <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-red-950/30 blur-[120px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-[#070707]" />
        </div>

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">

            {/* LEFT SIDE */}
            <div>

              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-950/30 px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-red-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                Exciting Updates Ahead
              </div>

              <h1 className="max-w-5xl text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl md:text-7xl xl:text-[82px]">
                YOUR COMFORT.
                <span className="mt-3 block text-red-600">
                  MORE POSSIBILITIES.
                </span>
              </h1>

              <div className="mt-8 h-1 w-24 rounded-full bg-red-600" />

              <p className="mt-9 max-w-2xl text-xl font-semibold leading-relaxed text-gray-200 md:text-2xl">
                Premium HVAC financing options are coming soon.
              </p>

              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
                At All Pro Climate Controls Corporation, we believe
                homeowners deserve dependable comfort and exceptional
                workmanship. We are currently exploring financing
                partnerships to introduce additional payment options
                for qualifying HVAC installations.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href="/estimate"
                  className="inline-flex items-center justify-center rounded-xl bg-red-600 px-7 py-4 text-center text-sm font-black shadow-lg shadow-red-900/30 transition duration-300 hover:-translate-y-1 hover:bg-red-700 sm:text-base"
                >
                  Request Financing Information
                </Link>

                <a
                  href="tel:9144794884"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-center text-sm font-black transition duration-300 hover:border-white/40 hover:bg-white/10 sm:text-base"
                >
                  Call 914-479-4884
                </a>

              </div>

              <p className="mt-6 max-w-xl text-xs leading-6 text-gray-500">
                Financing is not currently available.
                We are not accepting financing applications
                at this time.
              </p>

            </div>

            {/* RIGHT SIDE - LOGO FEATURE */}
            <div className="relative">

              <div className="absolute -inset-4 rounded-[36px] bg-red-700/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-zinc-900 via-[#111111] to-black p-7 shadow-2xl sm:p-10">

                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-red-600/10 blur-3xl" />

                <div className="relative flex flex-col items-center text-center">

                  <div className="flex min-h-[170px] w-full items-center justify-center rounded-2xl border border-white/10 bg-black/50 p-6">

                    <Image
                      src="/newlogo.png"
                      alt="All Pro Climate Controls Corporation Logo"
                      width={420}
                      height={180}
                      priority
                      className="h-auto w-full max-w-[340px] object-contain"
                    />

                  </div>

                  <div className="my-9 h-px w-full bg-gradient-to-r from-transparent via-red-600/60 to-transparent" />

                  <p className="text-xs font-black uppercase tracking-[0.3em] text-red-400">
                    Introducing Soon
                  </p>

                  <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
                    FINANCING
                    <span className="block text-red-600">
                      COMING SOON
                    </span>
                  </h2>

                  <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
                    We are working toward making additional
                    financing options available for future
                    heating and cooling projects.
                  </p>

                  <div className="mt-9 w-full rounded-xl border border-red-700/30 bg-red-950/20 px-5 py-4">

                    <p className="text-xs font-bold uppercase tracking-widest text-red-400">
                      Program Status
                    </p>

                    <p className="mt-2 text-sm font-semibold text-white">
                      Financing Partner Selection In Progress
                    </p>

                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* PREMIUM DIVIDER */}
      <div className="h-px bg-gradient-to-r from-transparent via-red-700/50 to-transparent" />

      {/* INTRODUCTION */}
      <section className="px-5 py-24 sm:px-8 md:py-32">

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">

          <div>

            <p className="mb-5 text-xs font-black uppercase tracking-[0.25em] text-red-500">
              The All Pro Standard
            </p>

            <h2 className="text-4xl font-black leading-tight tracking-tight md:text-5xl">
              EXCEPTIONAL
              <span className="block text-red-600">
                COMFORT.
              </span>
              WITHOUT COMPROMISE.
            </h2>

          </div>

          <div>

            <p className="text-lg leading-8 text-gray-300">
              Investing in your home's comfort is an
              important decision. Whether you are
              replacing an outdated air conditioner,
              installing a cold-climate heat pump,
              or upgrading your complete HVAC system,
              our team is here to help you make
              an informed choice.
            </p>

            <p className="mt-6 leading-8 text-gray-400">
              While our financing program is still
              in development, you can contact us
              today for equipment recommendations,
              professional estimates, and project
              planning assistance.
            </p>

          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="border-y border-white/10 bg-[#0d0d0d] px-5 py-24 sm:px-8 md:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-3xl">

            <p className="mb-5 text-xs font-black uppercase tracking-[0.25em] text-red-500">
              Premium HVAC Solutions
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              BUILT FOR COMFORT.
              <span className="mt-2 block text-red-600">
                DESIGNED TO LAST.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-400">
              We are exploring future financing solutions
              for the following types of HVAC projects.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {services.map((service) => (
              <div
                key={service.number}
                className="group rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900 to-black p-8 transition duration-300 hover:-translate-y-2 hover:border-red-600/50"
              >

                <span className="text-5xl font-black text-red-600/60">
                  {service.number}
                </span>

                <div className="mt-8 h-1 w-12 rounded-full bg-red-600 transition-all duration-300 group-hover:w-20" />

                <h3 className="mt-8 text-2xl font-black">
                  {service.title}
                </h3>

                <p className="mt-5 leading-7 text-gray-400">
                  {service.description}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* FINANCING STATUS */}
      <section className="px-5 py-24 sm:px-8 md:py-32">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-red-700/30 bg-gradient-to-br from-red-950/50 via-[#151010] to-black p-8 sm:p-12 md:p-20">

          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-red-600/15 blur-[100px]" />

          <div className="relative max-w-4xl">

            <div className="mb-8 inline-flex items-center rounded-full border border-red-500/30 bg-red-600/10 px-5 py-3 text-xs font-black uppercase tracking-[0.2em] text-red-400">
              Financing Program Announcement
            </div>

            <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl">
              MORE FLEXIBILITY.
              <span className="mt-3 block text-red-600">
                COMING SOON.
              </span>
            </h2>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-300">
              We are currently evaluating third-party
              financing providers to offer additional
              payment solutions for qualifying customers.
              Once a financing partnership is established,
              this page will provide details about
              available plans and the application process.
            </p>

            <div className="mt-10 rounded-2xl border border-white/10 bg-black/30 p-6">

              <p className="text-sm font-black text-white">
                Important Financing Information
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Financing is not currently offered
                by All Pro Climate Controls Corporation.
                Future financing options, if introduced,
                will be subject to third-party lender
                approval, eligibility requirements,
                and applicable terms and conditions.
                No financing rates or payment terms
                are being advertised at this time.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="border-t border-white/10 bg-zinc-950 px-5 py-24 sm:px-8 md:py-28">

        <div className="mx-auto max-w-5xl text-center">

          <p className="mb-6 text-xs font-black uppercase tracking-[0.25em] text-red-500">
            Westchester County HVAC Specialists
          </p>

          <h2 className="text-4xl font-black leading-tight md:text-6xl">
            YOUR NEXT COMFORT
            <span className="mt-2 block text-red-600">
              UPGRADE STARTS HERE.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            You don't need to wait to start planning
            your next heating or cooling project.
            Contact All Pro Climate Controls today
            to discuss your needs and request
            a professional estimate.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">

            <Link
              href="/estimate"
              className="rounded-xl bg-red-600 px-9 py-5 text-base font-black shadow-lg shadow-red-900/30 transition duration-300 hover:-translate-y-1 hover:bg-red-700"
            >
              Get a Free Estimate
            </Link>

            <a
              href="tel:9144794884"
              className="rounded-xl border border-white/20 bg-white/5 px-9 py-5 text-base font-black transition duration-300 hover:border-white/50 hover:bg-white/10"
            >
              Call Our Team
            </a>

          </div>

          <p className="mt-12 text-xs uppercase tracking-widest text-gray-500">
            All Pro Climate Controls Corporation
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Westchester County, New York
          </p>

        </div>
      </section>

    </main>
  );
}
