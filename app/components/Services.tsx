export default function Services() {
  const services = [
    "Central AC Installation",
    "Boilers & Hydronic Heat",
    "Heat Pump Systems",
    "Mini Split Systems",
    "Water Heaters",
    "Commercial HVAC",
  ];

  return (
    <section id="services" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <p className="font-black tracking-[4px] text-red-500">SERVICES</p>

        <h2 className="mt-4 max-w-4xl text-4xl font-black md:text-6xl">
          High-end comfort systems installed and serviced properly.
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-3xl border border-white/10 bg-zinc-950 p-8 shadow-2xl shadow-black hover:border-red-600"
            >
              <div className="mb-6 h-12 w-12 rounded-2xl bg-red-600" />
              <h3 className="text-2xl font-black">{service}</h3>
              <p className="mt-4 text-gray-400">
                Professional installation, repair, maintenance, and replacement
                with clean workmanship.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}