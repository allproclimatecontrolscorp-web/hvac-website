import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Request an HVAC Estimate",
  description: "Contact All Pro Climate Controls to discuss boiler, heat pump, AC or HVAC service in Westchester County and nearby Connecticut.",
  alternates: { canonical: "https://www.allproclimatecontrolscorporation.com/estimate" },
  openGraph: { title: "Request an HVAC Estimate | All Pro Climate Controls", description: "Contact All Pro Climate Controls to discuss boiler, heat pump, AC or HVAC service in Westchester County and nearby Connecticut.", url: "https://www.allproclimatecontrolscorporation.com/estimate", type: "website" },
};
export default function EstimatePage() {
  return (
    <main className="min-h-screen bg-black px-5 pb-28 pt-36 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <section>
          <p className="text-sm font-black uppercase tracking-widest text-red-500">All Pro Climate Controls</p>
          <h1 className="mt-5 text-4xl font-black md:text-6xl">Request an HVAC Estimate</h1>
          <p className="mt-6 text-lg leading-8 text-gray-300">Tell us what you need help with. We can discuss repair, replacement and installation options based on your equipment and property.</p>
          <h2 className="mt-8 text-2xl font-bold">What to include</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-gray-300">
            <li>Your name, phone number and town</li>
            <li>The type of equipment and service you need</li>
            <li>The issue you are experiencing or your installation goals</li>
            <li>Your preferred availability</li>
          </ul>
          <p className="mt-6 text-gray-400">For no heat or other urgent HVAC service, call to discuss availability. Sending an inquiry does not confirm an appointment.</p>
        </section>
        <section className="rounded-3xl border border-white/10 bg-zinc-950 p-8">
          <h2 className="text-2xl font-black">Contact All Pro</h2>
          <p className="mt-3 text-gray-400">Choose how to reach our team.</p>
          <a href="tel:+19144794884" className="mt-8 block rounded-xl bg-red-600 px-5 py-4 text-center text-lg font-bold hover:bg-red-700">Call (914) 479-4884</a>
          <a href="mailto:allproclimatecontrolscorp@gmail.com?subject=HVAC%20estimate%20request" className="mt-4 block rounded-xl border border-white/20 px-5 py-4 text-center font-bold hover:bg-white/10">Open email to request an estimate</a>
          <p className="mt-4 break-all text-sm text-gray-400">allproclimatecontrolscorp@gmail.com</p>
          <p className="mt-4 text-sm text-gray-400">The email button opens your email application. Review and send the message yourself.</p>
          <Link href="/locations" className="mt-8 inline-block font-bold text-red-500">View service areas →</Link>
        </section>
      </div>
    </main>
  );
}
