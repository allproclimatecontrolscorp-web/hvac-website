import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../data";

const baseUrl = "https://www.allproclimatecontrolscorporation.com";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `${baseUrl}/projects/${slug}`;
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: { title: project.title, description: project.description, url, type: "article" },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = projects.filter((item) => item.slug !== slug && item.services.some((service) => project.services.some((own) => own.slug === service.slug))).slice(0, 3);
  return (
    <main className="min-h-screen bg-black px-5 pb-24 pt-36 text-white">
      <article className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-400"><Link href="/" className="hover:text-white">Home</Link> / <Link href="/projects" className="hover:text-white">Projects</Link> / Case study</nav>
        <header className="mt-8 border-b border-white/10 pb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-red-400">{project.category}</p>
          <h1 className="mt-4 max-w-5xl text-4xl font-black leading-tight md:text-6xl">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">{project.description}</p>
        </header>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="space-y-10">
            <section>
              <h2 className="text-3xl font-black">Project background</h2>
              <p className="mt-4 leading-8 text-gray-300">{project.challenge}</p>
            </section>
            <section>
              <h2 className="text-3xl font-black">Work performed</h2>
              <ul className="mt-5 space-y-3">
                {project.work.map((item) => <li key={item} className="flex gap-3 rounded-xl border border-white/10 bg-zinc-950 p-4 leading-7 text-gray-300"><span aria-hidden="true" className="font-bold text-red-400">✓</span><span>{item}</span></li>)}
              </ul>
            </section>
            <section>
              <h2 className="text-3xl font-black">Documented outcome</h2>
              <p className="mt-4 leading-8 text-gray-300">{project.outcome}</p>
            </section>
            <section>
              <h2 className="text-3xl font-black">What this means for your HVAC system</h2>
              <p className="mt-4 leading-8 text-gray-300">{project.takeaway}</p>
            </section>
          </div>
          <aside className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6">
              <h2 className="text-xl font-black">Project details</h2>
              <dl className="mt-5 space-y-5 text-sm">
                {project.location && <div><dt className="text-gray-400">Location</dt><dd className="mt-1 font-bold"><Link href={`/locations/${project.location.slug}`} className="text-red-400 hover:underline">{project.location.name}</Link></dd></div>}
                <div><dt className="text-gray-400">Date</dt><dd className="mt-1 font-bold">{project.date}</dd></div>
                <div><dt className="text-gray-400">Equipment</dt><dd className="mt-1 font-bold leading-6">{project.equipment}</dd></div>
                <div><dt className="text-gray-400">Status</dt><dd className="mt-1 font-bold">{project.status}</dd></div>
              </dl>
            </div>
            <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6">
              <h2 className="text-xl font-black">Related HVAC services</h2>
              <ul className="mt-4 space-y-3">
                {project.services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`} className="font-bold text-red-400 hover:underline">{service.name} →</Link></li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6">
              <h2 className="text-xl font-black">Have a similar project?</h2>
              <p className="mt-3 text-sm leading-6 text-gray-300">Contact All Pro Climate Controls to discuss your service needs.</p>
              <a href="tel:+19144794884" className="mt-5 block rounded-xl bg-red-600 px-4 py-3 text-center font-bold hover:bg-red-700">Call (914) 479-4884</a>
              <Link href="/estimate" className="mt-3 block rounded-xl border border-white/20 px-4 py-3 text-center font-bold hover:bg-white/10">Request an estimate</Link>
            </div>
          </aside>
        </div>
        {related.length > 0 && <section className="mt-16 border-t border-white/10 pt-10">
          <h2 className="text-3xl font-black">Related projects</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((item) => <Link key={item.slug} href={`/projects/${item.slug}`} className="rounded-xl border border-white/10 bg-zinc-950 p-5 hover:border-red-500"><h3 className="font-bold">{item.title}</h3><p className="mt-3 text-sm text-gray-400">{item.description}</p><span className="mt-4 inline-block text-sm font-bold text-red-400">Read case study →</span></Link>)}
          </div>
        </section>}
        <Link href="/projects" className="mt-10 inline-block font-bold text-red-400">← All HVAC projects</Link>
      </article>
    </main>
  );
}
