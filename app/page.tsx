import Header from "./components/Header";
import WeatherTime from "./components/WeatherTime";

export default function Home() {
  return (
    <>
      <Header />

      <main className="bg-black text-white">
        <section
          className="relative min-h-screen overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: "url('/hero1.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(220,38,38,0.35),transparent_35%)]" />

          <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-28">
            <div className="max-w-5xl">
              <WeatherTime />

              <p className="mt-8 inline-flex rounded-full border border-red-500/40 bg-red-600/10 px-5 py-2 text-sm font-black tracking-[4px] text-red-400">
                WESTCHESTER COUNTY HVAC EXPERTS
              </p>

              <h1 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
                Luxury HVAC Work for Homes That Demand Better
              </h1>

              <p className="mt-6 max-w-3xl text-xl leading-relaxed text-gray-300">
                Premium heating, cooling, boilers, heat pumps, mini splits,
                water heaters, and commercial HVAC service across Westchester
                County.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="tel:9144794884"
                  className="rounded-xl bg-red-600 px-8 py-4 text-lg font-black text-white shadow-2xl shadow-red-900/40 hover:bg-red-700"
                >
                  📞 Call Now
                </a>

                <a
                  href="mailto:allproclimatecontrolscorp@gmail.com"
                  className="rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-lg font-black text-white backdrop-blur hover:bg-white hover:text-black"
                >
                  Free Estimate
                </a>
              </div>

              <div className="mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
                {[
                  ["⭐⭐⭐⭐⭐", "24 Five-Star Reviews"],
                  ["🚨", "Emergency Service"],
                  ["🛠️", "Premium Installations"],
                ].map(([icon, title]) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur"
                  >
                    <div className="text-3xl">{icon}</div>
                    <p className="mt-3 text-xl font-black">{title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-28">
          <div className="mx-auto max-w-7xl">
            <p className="font-black tracking-[4px] text-red-500">SERVICES</p>

            <h2 className="mt-4 max-w-4xl text-4xl font-black md:text-6xl">
              High-end comfort systems installed and serviced properly.
            </h2>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                "Central AC Installation",
                "Boilers & Hydronic Heat",
                "Heat Pump Systems",
                "Mini Split Systems",
                "Water Heaters",
                "Commercial HVAC",
              ].map((service) => (
                <div
                  key={service}
                  className="rounded-3xl border border-white/10 bg-zinc-950 p-8 shadow-2xl shadow-black hover:border-red-600"
                >
                  <div className="mb-6 h-12 w-12 rounded-2xl bg-red-600" />
                  <h3 className="text-2xl font-black">{service}</h3>
                  <p className="mt-4 text-gray-400">
                    Professional installation, repair, maintenance, and
                    replacement with clean workmanship.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-zinc-950 px-6 py-28">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <div>
              <p className="font-black tracking-[4px] text-red-500">
                WHY CHOOSE ALL PRO
              </p>

              <h2 className="mt-4 text-4xl font-black md:text-6xl">
                We treat your home like a luxury project.
              </h2>

              <p className="mt-6 text-lg leading-relaxed text-gray-300">
                All Pro Climate Controls Corp delivers clean installs, honest
                recommendations, emergency service, and premium HVAC solutions.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "24 Five-Star Google Reviews",
                "Residential & Light Commercial",
                "Emergency Heating & Cooling Service",
                "Clean Installations",
                "Boilers, AC, Heat Pumps & Mini Splits",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 text-lg font-bold"
                >
                  ✅ {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-28">
          <div className="mx-auto max-w-7xl">
            <p className="font-black tracking-[4px] text-red-500">OUR WORK</p>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              Recent HVAC Projects
            </h2>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                "/hero1.jpg",
                "/hero2.jpg",
                "/hero3.jpg",
                "/hero4.jpg",
                "/hero5.jpg",
                "/hero6.jpg",
              ].map((img) => (
                <div
                  key={img}
                  className="h-80 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
                >
                  <img
                    src={img}
                    alt="All Pro Climate Controls project"
                    className="h-full w-full object-cover transition duration-500 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-zinc-950 px-6 py-28">
          <div className="mx-auto max-w-7xl">
            <p className="font-black tracking-[4px] text-red-500">REVIEWS</p>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              Trusted by homeowners across Westchester.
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
                  <div className="text-2xl">⭐⭐⭐⭐⭐</div>
                  <p className="mt-5 text-lg text-gray-300">“{review}”</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-red-700 px-6 py-24">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
            <div>
              <p className="font-black tracking-[4px] text-red-200">
                READY TO SCHEDULE?
              </p>

              <h2 className="mt-4 text-4xl font-black md:text-6xl">
                Get premium HVAC service today.
              </h2>

              <p className="mt-6 text-xl text-red-100">
                Call, text, or email All Pro Climate Controls Corp.
              </p>
            </div>

            <div className="rounded-3xl bg-black p-8 shadow-2xl">
              <p className="text-2xl font-black">
                All Pro Climate Controls Corp
              </p>

              <div className="mt-6 space-y-4 text-lg text-gray-300">
                <p>📞 914-479-4884</p>
                <p>✉️ allproclimatecontrolscorp@gmail.com</p>
                <p>📍 375 Irving Ave</p>
                <p>⭐ 24 Five-Star Google Reviews</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="tel:9144794884"
                  className="rounded-xl bg-red-600 px-7 py-4 font-black hover:bg-red-700"
                >
                  Call Now
                </a>

                <a
                  href="mailto:allproclimatecontrolscorp@gmail.com"
                  className="rounded-xl border border-white/30 px-7 py-4 font-black hover:bg-white hover:text-black"
                >
                  Email Estimate
                </a>
              </div>
            </div>
          </div>
        </section>

        <a
          href="tel:9144794884"
          className="fixed bottom-5 left-5 right-5 z-50 rounded-2xl bg-red-600 py-4 text-center text-lg font-black shadow-2xl md:hidden"
        >
          📞 Call All Pro Climate Controls
        </a>
      </main>
    </>
  );
}