import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Meet All Pro Climate Controls",
  description: "Learn about Kevin and All Pro Climate Controls, an HVAC contractor based in Port Chester, NY.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/owner" },
  openGraph: { title: "Meet All Pro Climate Controls | All Pro Climate Controls", description: "Learn about Kevin and All Pro Climate Controls, an HVAC contractor based in Port Chester, NY.", url: "https://www.allproclimatecontrolscorporation.com/owner", type: "website" },
};
export default function OwnerPage() {
  return <main className="min-h-screen bg-black px-5 pb-28 pt-36 text-white">
    <section className="mx-auto max-w-4xl">
      <p className="text-sm font-bold uppercase tracking-widest text-red-500">All Pro Climate Controls Corporation</p>
      <h1 className="mt-5 text-4xl font-black md:text-6xl">Meet Kevin, the Owner</h1>
      <p className="mt-7 text-lg leading-8 text-gray-300">Based in Port Chester, New York, All Pro Climate Controls focuses on hands-on HVAC diagnostics, careful installations and direct communication with homeowners and businesses.</p>
      <p className="mt-5 leading-8 text-gray-300">Our work includes boilers, air conditioning, heat pumps, ductless mini-splits, airflow diagnostics and preventive maintenance. We evaluate the equipment and property before recommending repair or replacement options.</p>
      <div className="mt-8 flex flex-wrap gap-5"><Link href="/#projects" className="font-bold text-red-500">See our projects →</Link><Link href="/estimate" className="font-bold text-red-500">Contact our team →</Link></div>
    </section>
  </main>;
}
