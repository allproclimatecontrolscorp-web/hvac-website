import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "./data";

export const metadata: Metadata = {
  title: "HVAC Projects & Case Studies",
  description: "Explore documented heat pump installations, boiler repairs, AC diagnostics and HVAC maintenance projects by All Pro Climate Controls.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "HVAC Projects & Case Studies | All Pro Climate Controls",
    description: "Documented installation, repair and maintenance work from our HVAC team.",
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black px-5 pb-24 pt-36 text-white">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-400"><Link href="/" className="hover:text-white">Home</Link> / Projects</nav>
        <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight md:text-6xl">Real HVAC projects. <span className="text-red-500">Real workmanship.</span></h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">Explore installation, repair and diagnostic work from All Pro Climate Controls. These case studies explain the equipment, the problem or project scope, and the work documented by our team.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/estimate" className="rounded-xl bg-red-600 px-7 py-4 font-bold hover:bg-red-700">Discuss your project</Link>
          <Link href="/#projects" className="rounded-xl border border-white/20 px-7 py-4 font-bold hover:bg-white/10">View project photo gallery</Link>
        </div>
        <section className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-label="HVAC case studies">
          {projects.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="group flex flex-col rounded-2xl border border-white/10 bg-zinc-950 p-7 transition hover:border-red-500">
              <p className="text-xs font-bold uppercase tracking-wider text-red-400">{project.category}</p>
              <p className="mt-3 text-sm text-gray-400">{project.location?.name ? project.location.name + " • " : ""}{project.date}</p>
              <h2 className="mt-3 text-2xl font-black group-hover:text-red-400">{project.title}</h2>
              <p className="mt-4 flex-1 leading-7 text-gray-300">{project.description}</p>
              <p className="mt-5 text-sm text-gray-400">{project.status}</p>
              <span className="mt-4 font-bold text-red-400">Read case study →</span>
            </Link>
          ))}
        </section>
        <section className="mt-16 rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center md:p-12">
          <h2 className="text-3xl font-black">Planning your own HVAC project?</h2>
          <p className="mt-4 text-gray-300">Tell us about your equipment, comfort concerns and service location.</p>
          <a href="tel:+19144794884" className="mt-7 inline-block rounded-xl bg-red-600 px-8 py-4 font-bold hover:bg-red-700">Call (914) 479-4884</a>
          <Link href="/locations" className="mt-5 block font-bold text-red-400">Explore our service areas →</Link>
        </section>
      </div>
    </main>
  );
}
