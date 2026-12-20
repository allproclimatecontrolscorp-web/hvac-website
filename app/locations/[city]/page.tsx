
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocation, locations } from "../data";
import { localGuides } from "../local-guides";
import { projects } from "../../projects/data";

const baseUrl =
  "https://www.allproclimatecontrolscorporation.com";

const services = [
  {
    name: "Emergency HVAC Repair",
    href: "/services/emergency",
    description: "Heating and cooling troubleshooting and repairs.",
  },
  {
    name: "Air Conditioning",
    href: "/services/air-conditioning",
    description: "AC repairs, replacements, and maintenance.",
  },
  {
    name: "Heating Systems",
    href: "/services/heating",
    description: "Furnaces and heating system service.",
  },
  {
    name: "Boiler Repair & Replacement",
    href: "/services/boilers",
    description: "Steam and hot-water boiler service.",
  },
  {
    name: "Heat Pumps",
    href: "/services/heat-pumps",
    description: "High-efficiency and cold-climate heat pumps.",
  },
  {
    name: "Mini-Splits",
    href: "/services/mini-splits",
    description: "Ductless heating and cooling systems.",
  },
  {
    name: "HVAC Maintenance",
    href: "/services/maintenance",
    description: "Preventive HVAC inspections and maintenance.",
  },
];

export function generateStaticParams() {
  return locations.map(({ slug }) => ({
    city: slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const location = getLocation(city);

  if (!location) return {};

  return {
    title: `HVAC Repair & Installation in ${location.name}, ${location.state}`,
    description: `HVAC services in ${location.name}, ${location.state}. ${location.focus}. Call All Pro Climate Controls at (914) 479-4884.`,
    alternates: {
      canonical: `${baseUrl}/locations/${city}`,
    },
    openGraph: {
      title: `HVAC Services in ${location.name}, ${location.state}`,
      description: `Heating, cooling, boilers, heat pumps, and HVAC maintenance in ${location.name}.`,
      url: `${baseUrl}/locations/${city}`,
      type: "website",
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const location = getLocation(city);

  if (!location) notFound();

  const localProjects = projects.filter((project) => project.location?.slug === location.slug);

  const nearby = locations
    .filter(
      (item) =>
        item.region === location.region &&
        item.slug !== location.slug
    )
    .slice(0, 8);

  return (
    <main className="min-h-screen bg-black pt-28 text-white">
      <section className="mx-auto max-w-7xl px-5 py-20">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-400"><Link href="/" className="hover:text-white">Home</Link> / <Link href="/locations" className="hover:text-white">Service Areas</Link> / {location.name}, {location.state}</nav>
        <p className="mt-4 font-bold uppercase tracking-widest text-red-500">All Pro Climate Controls | Service Areas</p>

        <h1 className="mt-6 text-4xl font-black md:text-6xl">
          HVAC Repair & Installation in{" "}
          <span className="text-red-500">
            {location.name}, {location.state}
          </span>
        </h1>

        <p className="mt-7 max-w-3xl text-lg leading-8 text-gray-300">
          All Pro Climate Controls provides heating,
          air conditioning, boiler, heat pump, mini-split,
          and HVAC maintenance services in {location.name}
          and surrounding communities.
        </p>

        <p className="mt-5 max-w-3xl leading-8 text-gray-300">
          Our services include {location.focus.toLowerCase()}.
          We evaluate each property's equipment and comfort
          requirements before recommending solutions.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="tel:+19144794884"
            className="rounded-xl bg-red-600 px-7 py-4 font-bold hover:bg-red-700"
          >
            Call (914) 479-4884
          </a>

          <Link
            href="/estimate"
            className="rounded-xl border border-white/20 px-7 py-4 font-bold hover:bg-white/10"
          >
            Request an Estimate
          </Link>
        </div>
      </section>

      <section className="bg-zinc-950 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-3xl font-black">
            HVAC Services in {location.name}
          </h2>

          <p className="mt-4 max-w-3xl text-gray-400">
            From troubleshooting existing equipment to
            planning an energy-efficient replacement,
            we offer a range of heating and cooling services.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="rounded-2xl border border-white/10 bg-black p-7 transition hover:border-red-500"
              >
                <h3 className="text-xl font-bold">
                  {service.name}
                </h3>

                <p className="mt-3 leading-7 text-gray-400">
                  {service.description}
                </p>

                <span className="mt-5 inline-block font-bold text-red-500">
                  Explore Service →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black">
              Planning HVAC Service in {location.name}
            </h2>
            <p className="mt-5 leading-8 text-gray-300">{localGuides[location.slug]}</p>
            <h2 className="mt-10 text-2xl font-black">
              Heating & Cooling Solutions
            </h2>

            <p className="mt-5 leading-8 text-gray-300">
              Homes and businesses in {location.name} have
              different HVAC requirements depending on
              building construction, insulation, ductwork,
              and existing equipment.
            </p>

            <p className="mt-5 leading-8 text-gray-300">
              We service steam and hot-water boilers,
              furnaces, central air conditioning,
              ductless mini-splits, and cold-climate
              heat pumps.
            </p>

            <p className="mt-5 leading-8 text-gray-300">
              We can also investigate uneven temperatures,
              airflow restrictions, humidity concerns,
              and system performance issues.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-8">
            <h2 className="text-2xl font-black">
              Why Choose All Pro?
            </h2>

            <div className="mt-7 space-y-5 text-gray-300">
              <p>✓ Heating and cooling diagnostics</p>
              <p>✓ Boiler and furnace service</p>
              <p>✓ Heat pump and mini-split installations</p>
              <p>✓ HVAC maintenance options</p>
              <p>✓ Residential and commercial service</p>
              <p>✓ Direct communication with our team</p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm text-gray-400">
                Serving {location.name}, {location.state}
              </p>

              <a
                href="tel:+19144794884"
                className="mt-2 block text-2xl font-black text-red-500"
              >
                (914) 479-4884
              </a>
            </div>
          </div>
        </div>
      </section>

      {localProjects.length > 0 && (
        <section className="border-t border-white/10 px-5 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-black">HVAC Project Case Studies in {location.name}</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {localProjects.map((project) => (
                <Link key={project.slug} href={`/projects/${project.slug}`} className="rounded-2xl border border-white/10 bg-zinc-950 p-6 hover:border-red-500">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-3 leading-7 text-gray-400">{project.description}</p>
                  <span className="mt-4 inline-block font-bold text-red-400">Read case study →</span>
                </Link>
              ))}
            </div>
            <Link href="/projects" className="mt-6 inline-block font-bold text-red-400">View all projects →</Link>
          </div>
        </section>
      )}

      <section className="bg-zinc-950 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-3xl font-black">
            Other Areas We Serve in {location.region}
          </h2>

          <div className="mt-8 flex flex-wrap gap-3">
            {nearby.map((area) => (
              <Link
                key={area.slug}
                href={`/locations/${area.slug}`}
                className="rounded-xl border border-white/10 bg-black px-5 py-3 text-sm font-bold transition hover:border-red-500"
              >
                {area.name}, {area.state}
              </Link>
            ))}
          </div>

          <Link
            href="/locations"
            className="mt-8 inline-block font-bold text-red-500"
          >
            View All Service Areas →
          </Link>
        </div>
      </section>

      <section className="px-5 py-20 text-center">
        <h2 className="text-3xl font-black md:text-4xl">
          Need HVAC Service in {location.name}?
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          Contact All Pro Climate Controls for heating,
          cooling, repairs, and installation.
        </p>

        <Link
          href="/estimate"
          className="mt-8 inline-block rounded-xl bg-red-600 px-9 py-4 font-bold hover:bg-red-700"
        >
          Request Your Estimate
        </Link>
      </section>
    </main>
  );
}
