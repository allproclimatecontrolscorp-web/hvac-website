import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "HVAC Repair & Installation Westchester NY | All Pro Climate Controls",
  description:
    "Need HVAC repair or a new heating and cooling system? All Pro Climate Controls provides boiler repair, AC installation, heat pumps and mini splits throughout Westchester County, NY and Greenwich, CT. Call (914) 479-4884.",
  alternates: {
    canonical: "https://www.allproclimatecontrolscorporation.com/",
  },
  openGraph: {
    title:
      "All Pro Climate Controls | HVAC Services in Westchester NY",
    description:
      "Professional HVAC repairs, boiler replacements, AC installations and high-efficiency heat pumps. Serving Westchester County and Greenwich, CT.",
    url: "https://www.allproclimatecontrolscorporation.com",
    siteName: "All Pro Climate Controls Corporation",
    type: "website",
  },
};

const PHONE = "9144794884";
const PHONE_DISPLAY = "(914) 479-4884";

const services = [
  {
    eyebrow: "HEATING REPAIR",
    title: "Boiler Repair & Replacement",
    problem: "No heat? Boiler not working properly?",
    description:
      "Steam and hot-water boiler repairs, maintenance, circulator pumps, heating controls and complete boiler replacements.",
    href: "/services/boilers",
    image: "/hero3.jpg",
  },
  {
    eyebrow: "AIR CONDITIONING",
    title: "AC Repair & Installation",
    problem: "AC running but your home is still hot?",
    description:
      "Central AC diagnostics, repairs, complete system replacements, professional installations and seasonal maintenance.",
    href: "/services/air-conditioning",
    image: "/hero4.jpg",
  },
  {
    eyebrow: "HIGH-EFFICIENCY UPGRADES",
    title: "Heat Pump Installation",
    problem: "Looking to upgrade your heating and cooling?",
    description:
      "Cold-climate heat pumps, high-efficiency systems, equipment replacements and professionally planned installations.",
    href: "/services/heat-pumps",
    image: "/hero5.jpg",
  },
  {
    eyebrow: "DUCTLESS COMFORT",
    title: "Mini-Split Installation",
    problem: "Rooms too hot or too cold?",
    description:
      "Single-zone and multi-zone ductless heating and cooling for bedrooms, additions, finished spaces and entire homes.",
    href: "/services/mini-splits",
    image: "/hero6.jpg",
  },
  {
    eyebrow: "HOT WATER",
    title: "Water Heater Services",
    problem: "No hot water or unreliable equipment?",
    description:
      "Water heater diagnostics, maintenance, replacements and professional installations.",
    href: "/services/water-heaters",
    image: "/hero1.jpg",
  },
  {
    eyebrow: "BUSINESS SOLUTIONS",
    title: "Commercial HVAC",
    problem: "Heating or cooling issues at your business?",
    description:
      "Light-commercial heating, air conditioning, maintenance, equipment replacements and refrigeration services.",
    href: "/services/commercial-hvac",
    image: "/hero2.jpg",
  },
];

const projectImages = [
  "/hero1.jpg",
  "/hero2.jpg",
  "/hero3.jpg",
  "/hero4.jpg",
  "/hero5.jpg",
  "/hero6.jpg",
];

const serviceAreas = [
  { name: "Port Chester, NY", slug: "port-chester-ny" },
  { name: "Rye, NY", slug: "rye-ny" },
  { name: "Scarsdale, NY", slug: "scarsdale-ny" },
  { name: "White Plains, NY", slug: "white-plains-ny" },
  { name: "Harrison, NY", slug: "harrison-ny" },
  { name: "Larchmont, NY", slug: "larchmont-ny" },
  { name: "Armonk, NY", slug: "armonk-ny" },
  { name: "Yonkers, NY", slug: "yonkers-ny" },
  { name: "New Rochelle, NY", slug: "new-rochelle-ny" },
  { name: "Greenwich, CT", slug: "greenwich-ct" },
  { name: "Stamford, CT", slug: "stamford-ct" },
  { name: "Darien, CT", slug: "darien-ct" },
  { name: "New Canaan, CT", slug: "new-canaan-ct" },
];

const buttonPrimary =
  "inline-flex items-center justify-center rounded-xl bg-red-600 px-8 py-4 text-center text-base font-black text-white shadow-lg shadow-red-950/40 transition hover:-translate-y-0.5 hover:bg-red-500";

const buttonSecondary =
  "inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-8 py-4 text-center text-base font-black text-white backdrop-blur transition hover:bg-white hover:text-black";

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.allproclimatecontrolscorporation.com/#business",
  "name": "All Pro Climate Controls Corporation",
  "url": "https://www.allproclimatecontrolscorporation.com/",
  "logo": "https://www.allproclimatecontrolscorporation.com/newlogo.png",
  "telephone": "+1-914-479-4884",
  "email": "allproclimatecontrolscorp@gmail.com",
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Westchester County, New York"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Fairfield County, Connecticut"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Bronx, New York"
    }
  ]
};

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-[#090909] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c") }} />

      {/* HERO */}

      <section className="relative isolate min-h-[90vh] overflow-hidden">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage: "url('/hero1.jpg')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/90 to-black/50" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-transparent to-black/20" />

        <div className="mx-auto flex min-h-[90vh] max-w-7xl items-center px-5 pb-20 pt-40 sm:px-8 lg:pt-48">
          <div className="max-w-5xl">

            <p className="inline-flex rounded-full border border-red-500/40 bg-red-950/60 px-4 py-2 text-xs font-black uppercase tracking-[2px] text-red-300 sm:text-sm">
              Westchester County, NY • Heating & Cooling
            </p>

            <h1 className="mt-7 max-w-5xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl">
              No Heat?
              <br />
              No AC?
              <br />
              <span className="text-red-500">
                We Can Help.
              </span>
            </h1>

            <h2 className="mt-7 max-w-3xl text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">
              Expert HVAC Repairs, Replacements &
              Installations in Westchester County.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              Whether your boiler stopped working,
              your AC needs replacing, or you're ready
              for a high-efficiency heat pump,
              All Pro Climate Controls delivers
              professional solutions designed
              around your home.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`tel:${PHONE}`}
                className={buttonPrimary}
              >
                Call Now — {PHONE_DISPLAY}
              </a>

              <Link
                href="/estimate"
                className={buttonSecondary}
              >
                Request an Estimate
              </Link>
            </div>

            <p className="mt-4 text-sm text-gray-300">
              Serving Westchester County, NY
              and Greenwich, CT
            </p>

            <div className="mt-12 grid gap-3 sm:grid-cols-3">

              <div className="rounded-2xl border border-yellow-500/20 bg-black/70 p-5 backdrop-blur">
                <p className="text-xl tracking-wider text-yellow-400">
                  ★★★★★
                </p>
                <p className="mt-3 text-xl font-black">
                  44 Five-Star Reviews
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Google customer reviews
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-black/70 p-5 backdrop-blur">
                <p className="text-2xl">🚨</p>
                <p className="mt-3 text-xl font-black">
                  Emergency HVAC Service
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Call to check availability
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-black/70 p-5 backdrop-blur">
                <p className="text-2xl">🛠️</p>
                <p className="mt-3 text-xl font-black">
                  Professional Installation
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Detail-focused workmanship
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* URGENT REPAIR CONVERSION */}

      <section className="border-y border-red-900/40 bg-red-950/30 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="text-xs font-black uppercase tracking-[3px] text-red-400">
              NEED SERVICE?
            </p>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              Your Heating or Cooling Problem
              Shouldn't Have to Wait.
            </h2>

            <p className="mt-3 max-w-2xl text-gray-300">
              No heat, weak airflow, leaking equipment
              or an AC that won't cool?
              Call to discuss your problem and
              available service options.
            </p>
          </div>

          <a
            href={`tel:${PHONE}`}
            className={`${buttonPrimary} shrink-0`}
          >
            Call for HVAC Service
          </a>
        </div>
      </section>

      {/* INSTALLATION SALES SECTION */}

      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
              SYSTEM REPLACEMENT & INSTALLATION
            </p>

            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Stop Pouring Money Into
              an Unreliable HVAC System.
            </h2>

            <p className="mt-7 text-lg leading-8 text-gray-300">
              Constant repairs? Uneven temperatures?
              An older system struggling to keep up?
              It may be time to explore a replacement.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-400">
              We help homeowners evaluate central AC
              replacements, boiler installations,
              cold-climate heat pumps and ductless
              mini-split systems.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Central AC Replacements",
                "Boiler Installations",
                "Cold-Climate Heat Pumps",
                "Multi-Zone Mini Splits",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-zinc-950 p-4 font-bold"
                >
                  <span className="text-red-500">✓</span>
                  {item}
                </div>
              ))}
            </div>

            <Link
              href="/estimate"
              className={`${buttonPrimary} mt-9`}
            >
              Request an Installation Estimate
            </Link>

            <p className="mt-4 text-sm text-gray-500">
              Get guidance on replacement options
              for your property.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
            <img
              src="/hero4.jpg"
              alt="HVAC installation project by All Pro Climate Controls"
              className="h-[420px] w-full object-cover lg:h-[600px]"
            />

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent p-7 pt-28">

              <p className="text-xs font-black uppercase tracking-[3px] text-red-400">
                BUILT AROUND YOUR HOME
              </p>

              <p className="mt-2 text-2xl font-black">
                Thoughtful System Design.
                Professional Workmanship.
              </p>

            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section
        id="services"
        className="scroll-mt-36 bg-zinc-950 px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
            WHAT CAN WE HELP YOU WITH?
          </p>

          <h2 className="mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Heating & Cooling Services
            for Every Stage of Your Home.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Whether you need an immediate repair,
            regular maintenance or a complete upgrade,
            explore our HVAC services below.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-black transition duration-300 hover:-translate-y-1 hover:border-red-600/60"
              >
                <div className="relative h-44 overflow-hidden bg-zinc-900">
                  <img
                    src={service.image}
                    alt={`${service.title} - All Pro Climate Controls`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="p-7">

                  <p className="text-xs font-black uppercase tracking-[2px] text-red-500">
                    {service.eyebrow}
                  </p>

                  <h3 className="mt-3 text-2xl font-black">
                    {service.title}
                  </h3>

                  <p className="mt-4 font-bold text-white">
                    {service.problem}
                  </p>

                  <p className="mt-3 leading-7 text-gray-400">
                    {service.description}
                  </p>

                  <p className="mt-7 font-black text-red-400">
                    Explore Service →
                  </p>

                </div>
              </Link>
            ))}
          </div>
          <Link href="/services" className="mt-8 inline-block font-bold text-red-500 hover:text-red-400">
            View All HVAC Services →
          </Link>
        </div>
      </section>

      {/* OWNER / TRUST */}

      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
              THE ALL PRO DIFFERENCE
            </p>

            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Your HVAC System Is a Major Investment.
              Treat It That Way.
            </h2>

            <p className="mt-7 text-lg leading-8 text-gray-300">
              At All Pro Climate Controls,
              we believe homeowners deserve
              clear explanations, careful diagnostics,
              and installations completed with
              attention to detail.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-400">
              From selecting equipment to
              planning ductwork and system controls,
              we focus on solutions that make sense
              for your property.
            </p>

            <Link
              href="/owner"
              className={`${buttonSecondary} mt-9`}
            >
              Meet the Owner →
            </Link>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Real HVAC Experience",
                description:
                  "Hands-on work with boilers, central air conditioning, heat pumps, mini splits and complex heating systems.",
              },
              {
                title: "Attention to Detail",
                description:
                  "Careful planning, clean equipment installations and thoughtful troubleshooting.",
              },
              {
                title: "Clear Communication",
                description:
                  "Understand the problem, discuss your options and make informed decisions.",
              },
              {
                title: "Local Service",
                description:
                  "Based in Port Chester and serving homeowners across Westchester County and Greenwich.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-zinc-950 p-6"
              >
                <h3 className="flex items-center gap-3 text-xl font-black">
                  <span className="text-red-500">✓</span>
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REAL WORK */}

      <section
        id="projects"
        className="scroll-mt-36 bg-zinc-950 px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
            SEE THE WORK BEHIND OUR NAME
          </p>

          <h2 className="mt-5 text-4xl font-black sm:text-5xl lg:text-6xl">
            Real Projects.
            Real Workmanship.
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-400">
            Take a look at HVAC installation and
            service projects from All Pro Climate Controls.
            We believe our work should speak for itself.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projectImages.map((image, index) => (
              <div
                key={image}
                className="group relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-black"
              >
                <img
                  src={image}
                  alt={`All Pro Climate Controls project photo ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <p className="absolute bottom-5 left-5 text-xs font-black uppercase tracking-[2px]">
                  ALL PRO PROJECT
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/projects" className={buttonPrimary}>Explore HVAC Case Studies</Link>
            <Link href="/estimate" className="rounded-xl border border-white/20 px-7 py-4 font-bold hover:bg-white/10">Discuss Your HVAC Project</Link>
          </div>

        </div>
      </section>

      {/* REVIEWS */}

      <section
        id="reviews"
        className="scroll-mt-36 border-y border-white/10 px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-5xl text-center">

          <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
            CUSTOMER TRUST
          </p>

          <h2 className="mt-5 text-4xl font-black sm:text-5xl lg:text-6xl">
            A Reputation Built One Job at a Time.
          </h2>

          <div className="mt-12 rounded-3xl border border-yellow-500/20 bg-zinc-950 px-6 py-12 sm:p-16">

            <p className="text-3xl tracking-[5px] text-yellow-400">
              ★★★★★
            </p>

            <p className="mt-6 text-7xl font-black sm:text-8xl">
              44
            </p>

            <h3 className="mt-4 text-2xl font-black sm:text-3xl">
              Five-Star Google Reviews
            </h3>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
              Thank you to the homeowners who
              have trusted us with their heating
              and cooling systems and shared
              their experiences.
            </p>

            <p className="mt-5 text-xs text-gray-500">
              Review count provided by the business.
            </p>

          </div>
        </div>
      </section>

      {/* LOCAL SERVICE AREAS */}

      <section className="bg-zinc-950 px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-black uppercase tracking-[3px] text-red-500">
            YOUR LOCAL HVAC CONTRACTOR
          </p>

          <h2 className="mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Proudly Serving Westchester County
            & Greenwich, CT.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Based in Port Chester, New York,
            All Pro Climate Controls provides
            heating, air conditioning, boiler,
            and heat pump services throughout
            the surrounding communities.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {serviceAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/locations/${area.slug}`}
                className="rounded-full border border-white/15 bg-black px-5 py-3 text-sm font-bold transition hover:border-red-500 hover:text-red-400"
              >
                {area.name}
              </Link>
            ))}
          </div>

          <Link
            href="/locations"
            className="mt-8 inline-block font-bold text-red-500 hover:text-red-400"
          >
            View All 50 HVAC Service Areas →
          </Link>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${PHONE}`}
              className={buttonPrimary}
            >
              Call Your Local HVAC Contractor
            </a>

            <Link
              href="/estimate"
              className={buttonSecondary}
            >
              Request Service Online
            </Link>
          </div>
        </div>
      </section>

      {/* FINANCING */}

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-gradient-to-br from-red-950/40 to-zinc-950 p-8 sm:p-12">

          <p className="text-xs font-black uppercase tracking-[3px] text-red-500">
            FUTURE PAYMENT OPTIONS
          </p>

          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            Financing — Coming Soon
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-gray-300">
            We're exploring financing options
            for future HVAC installation projects.
            Customer financing is not currently available.
          </p>

          <Link
            href="/financing"
            className={`${buttonSecondary} mt-7`}
          >
            Learn More
          </Link>

        </div>
      </section>

      {/* FINAL CONVERSION */}

      <section className="bg-red-700 px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-sm font-black uppercase tracking-[3px] text-red-200">
              READY TO GET STARTED?
            </p>

            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Let's Get Your Home Comfortable Again.
            </h2>

            <p className="mt-6 max-w-2xl text-xl leading-8 text-red-100">
              Need a repair? Planning an HVAC replacement?
              Ready for a high-efficiency upgrade?
              Contact All Pro Climate Controls
              and tell us what you need.
            </p>
          </div>

          <div className="rounded-3xl bg-black p-7 shadow-2xl sm:p-10">

            <h3 className="text-2xl font-black">
              All Pro Climate Controls Corp.
            </h3>

            <p className="mt-3 text-sm uppercase tracking-[2px] text-red-400">
              Heating • Cooling • Boilers • Heat Pumps
            </p>

            <a
              href={`tel:${PHONE}`}
              className="mt-8 block text-2xl font-black hover:text-red-400"
            >
              {PHONE_DISPLAY}
            </a>

            <a
              href="mailto:allproclimatecontrolscorp@gmail.com"
              className="mt-4 block break-all text-sm text-gray-400 hover:text-white"
            >
              allproclimatecontrolscorp@gmail.com
            </a>

            <p className="mt-4 text-gray-400">
              Port Chester, NY • Westchester County
            </p>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${PHONE}`}
                className={buttonPrimary}
              >
                Call Now
              </a>

              <Link
                href="/estimate"
                className={buttonSecondary}
              >
                Request Estimate
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* MOBILE CALL BAR */}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-black/95 p-3 shadow-2xl backdrop-blur md:hidden">
        <div className="grid grid-cols-2 gap-2">

          <a
            href={`tel:${PHONE}`}
            className="rounded-xl bg-red-600 px-3 py-4 text-center text-sm font-black"
          >
            📞 Call Now
          </a>

          <Link
            href="/estimate"
            className="rounded-xl border border-white/25 bg-zinc-900 px-3 py-4 text-center text-sm font-black"
          >
            Get Estimate
          </Link>

        </div>
      </div>

    </main>
  );
}