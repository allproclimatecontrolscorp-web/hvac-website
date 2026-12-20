import Link from "next/link";
import type { ReactNode } from "react";

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return <>{children}<section className="border-t border-white/10 bg-zinc-950 px-5 py-12 text-center text-white">
    <h2 className="text-2xl font-black">Find HVAC services near you</h2>
    <p className="mt-3 text-gray-400">Explore our service areas in Westchester County, Fairfield County and the Bronx.</p>
    <div className="mt-6 flex flex-wrap justify-center gap-5">
      <Link href="/locations" className="font-bold text-red-400">All service areas →</Link>
      <Link href="/services" className="font-bold text-red-400">All HVAC services →</Link>
      <Link href="/projects" className="font-bold text-red-400">HVAC project case studies →</Link>
      <Link href="/estimate" className="font-bold text-red-400">Request service →</Link>
    </div>
  </section></>;
}
