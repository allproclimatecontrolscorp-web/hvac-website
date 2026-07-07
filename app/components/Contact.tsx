export default function Contact() {
  return (
    <section className="bg-gradient-to-r from-red-700 to-red-600 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-5xl font-black text-white">
          Ready to Schedule?
        </h2>

        <p className="mt-6 max-w-2xl text-xl text-red-100">
          Call or email All Pro Climate Controls Corp today for professional HVAC
          installation, service, maintenance, and emergency repairs.
        </p>

        <div className="mt-10 rounded-3xl bg-black p-8">
          <p className="text-2xl font-black text-white">
            All Pro Climate Controls Corp
          </p>

          <div className="mt-6 space-y-4 text-lg text-gray-300">
            <p>📞 914-479-4884</p>
            <p>✉️ allproclimatecontrolscorp@gmail.com</p>
            <p>📍 375 Irving Ave</p>
            <p>⭐ 24 Google Reviews</p>
          </div>

          <div className="mt-8 flex gap-4">
            <a
              href="tel:9144794884"
              className="rounded-xl bg-red-600 px-8 py-4 font-bold text-white"
            >
              Call Now
            </a>

            <a
              href="mailto:allproclimatecontrolscorp@gmail.com"
              className="rounded-xl border border-white px-8 py-4 font-bold text-white"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}