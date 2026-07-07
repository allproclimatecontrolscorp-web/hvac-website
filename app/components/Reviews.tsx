export default function Reviews() {
  return (
    <section id="reviews" className="bg-zinc-950 px-6 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="font-black tracking-[4px] text-red-500">
          CUSTOMER STORIES
        </p>

        <h2 className="mt-4 text-4xl font-black md:text-6xl">
          5.0 Google Rating. 24 Five-Star Reviews.
        </h2>

        <p className="mt-6 max-w-3xl text-lg text-gray-400">
          Real customers trust All Pro Climate Controls for fast response,
          honest service, and professional HVAC work.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-black p-8">
            <div className="text-3xl">⭐⭐⭐⭐⭐</div>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              “Kevin and his company were absolutely outstanding. He came out
              late at night twice to make sure our central AC was running again.”
            </p>
            <p className="mt-8 font-black">— Melvin Polanco</p>
            <p className="text-sm text-gray-500">Rockland County</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black p-8">
            <div className="text-3xl">⭐⭐⭐⭐⭐</div>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              “Fair and honest pricing, excellent work, on time, and cleaned up
              after himself. Highly recommend.”
            </p>
            <p className="mt-8 font-black">— Google Customer</p>
            <p className="text-sm text-gray-500">Westchester County</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black p-8">
            <div className="text-3xl">⭐⭐⭐⭐⭐</div>
            <p className="mt-6 text-lg leading-relaxed text-gray-300">
              “Extremely competent and courteous. He explained the repair
              process and made sure everything was working properly.”
            </p>
            <p className="mt-8 font-black">— Google Customer</p>
            <p className="text-sm text-gray-500">Local Homeowner</p>
          </div>
        </div>

        <a
          href="https://www.google.com/search?q=allproclimatecontrolscorporation"
          target="_blank"
          className="mt-10 inline-block rounded-xl bg-red-600 px-8 py-4 font-black text-white hover:bg-red-700"
        >
          Read All Google Reviews
        </a>
      </div>
    </section>
  );
}