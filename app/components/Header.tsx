
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const services = [
  ["Air Conditioning", "/services/air-conditioning"],
  ["Heating", "/services/heating"],
  ["Heat Pumps", "/services/heat-pumps"],
  ["Boilers", "/services/boilers"],
  ["Mini-Splits", "/services/mini-splits"],
  ["HVAC Repair", "/services/hvac-repair"],
  ["HVAC Maintenance", "/services/maintenance"],
  ["Indoor Air Quality", "/services/indoor-air-quality"],
  ["Refrigeration", "/services/refrigeration"],
  ["Commercial HVAC", "/services/commercial-hvac"],
  ["Emergency HVAC", "/services/emergency"],
  ["Water Heaters", "/services/water-heaters"],
];

export default function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-3 py-3 md:px-4 md:py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-black/85 px-4 py-3 text-white shadow-2xl backdrop-blur-xl md:px-5">

        {/* LOGO */}
        <Link
          href="/"
          className="flex shrink-0 items-center transition duration-300 hover:opacity-90"
          aria-label="All Pro Climate Controls Home"
        >
          <Image
            src="/newlogo.png"
            alt="All Pro Climate Controls Corp."
            width={320}
            height={125}
            priority
            className="h-auto w-[155px] object-contain sm:w-[180px] lg:w-[205px] xl:w-[225px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-5 text-sm font-bold xl:flex">

          <Link
            href="/"
            className="transition hover:text-red-500"
          >
            Home
          </Link>

          {/* SERVICES DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-2 transition hover:text-red-500"
              aria-expanded={servicesOpen}
              aria-label="Services menu"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Services
              <span
                className={`text-[10px] transition duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-4">
                <div className="w-72 rounded-2xl border border-white/10 bg-zinc-950/95 p-3 shadow-2xl backdrop-blur-xl">

                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="block rounded-xl px-4 py-3 font-black text-red-500 transition hover:bg-white/5"
                  >
                    View All Services
                  </Link>

                  <div className="my-2 h-px bg-white/10" />

                  {services.map(([name, href]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white"
                    >
                      {name}
                    </Link>
                  ))}

                </div>
              </div>
            )}
          </div>

          <Link href="/locations" className="transition hover:text-red-500">Service Areas</Link>

          {/* FINANCING - COMING SOON */}
          <Link
            href="/financing"
            className="transition hover:text-red-500"
          >
            Financing
          </Link>

          {/* PROJECTS */}
          <Link
            href="/#projects"
            className="transition hover:text-red-500"
          >
            Projects
          </Link>

          {/* REVIEWS */}
          <Link
            href="/#reviews"
            className="transition hover:text-red-500"
          >
            Reviews
          </Link>

        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-3 xl:flex">

          <a
            href="tel:9144794884"
            className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-black transition hover:bg-white hover:text-black"
          >
            914-479-4884
          </a>

          <Link
            href="/estimate"
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-black shadow-lg shadow-red-900/30 transition hover:-translate-y-0.5 hover:bg-red-700"
          >
            Free Estimate
          </Link>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-2xl transition hover:bg-white/10 xl:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-h-[75vh] max-w-7xl overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950/95 p-5 text-white shadow-2xl backdrop-blur-xl xl:hidden">

          <div className="flex flex-col gap-1">

            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 font-bold transition hover:bg-white/5"
            >
              Home
            </Link>

            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 font-black text-red-500 transition hover:bg-white/5"
            >
              Services
            </Link>

            <div className="ml-3 border-l border-white/10 pl-3">
              {services.map(([name, href]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
                >
                  {name}
                </Link>
              ))}
            </div>

            <div className="my-3 h-px bg-white/10" />

            <Link href="/locations" onClick={() => setMobileOpen(false)} className="rounded-xl px-4 py-3 font-bold transition hover:bg-white/5">Service Areas</Link>

            {/* FINANCING - COMING SOON */}
            <Link
              href="/financing"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 font-bold transition hover:bg-white/5"
            >
              Financing
            </Link>

            {/* PROJECTS */}
            <Link
              href="/#projects"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 font-bold transition hover:bg-white/5"
            >
              Projects
            </Link>

            {/* REVIEWS */}
            <Link
              href="/#reviews"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-3 font-bold transition hover:bg-white/5"
            >
              Reviews
            </Link>

            {/* MOBILE ACTIONS */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">

              <a
                href="tel:9144794884"
                className="rounded-xl border border-white/20 px-5 py-4 text-center font-black"
              >
                📞 Call All Pro
              </a>

              <Link
                href="/estimate"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-red-600 px-5 py-4 text-center font-black"
              >
                Get Free Estimate
              </Link>

            </div>

          </div>
        </div>
      )}
    </header>
  );
}
