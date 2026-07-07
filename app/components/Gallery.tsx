export default function Gallery() {
  const images = [
    "/hero1.jpg",
    "/hero2.jpg",
    "/hero3.jpg",
    "/hero4.jpg",
    "/hero5.jpg",
    "/hero6.jpg",
  ];

  return (
    <section id="gallery" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <p className="font-black tracking-[4px] text-red-500">
          OUR WORK
        </p>

        <h2 className="mt-4 text-4xl font-black md:text-6xl">
          Precision installations. Luxury results.
        </h2>

        <p className="mt-6 max-w-3xl text-lg text-gray-400">
          Every installation is completed with clean workmanship,
          professional craftsmanship, and attention to every detail.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {images.map((image) => (
            <div
              key={image}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
            >
              <img
                src={image}
                alt="All Pro Climate Controls Project"
                className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}