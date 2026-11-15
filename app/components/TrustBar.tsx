export default function TrustBar() {
  const items = [
    {
      title: "5.0 Rating",
      subtitle: "Google Reviews",
      icon: "⭐",
    },
    {
      title: "24/7",
      subtitle: "Emergency Service",
      icon: "🚨",
    },
    {
      title: "Licensed",
      subtitle: "& Insured",
      icon: "🛡️",
    },
    {
      title: "Westchester",
      subtitle: "Serving NY & CT",
      icon: "📍",
    },
  ];

  return (
    <section className="border-y border-white/10 bg-zinc-950">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="text-center transition duration-300 hover:scale-105"
          >
            <div className="text-4xl">{item.icon}</div>

            <h3 className="mt-3 text-2xl font-black text-white">
              {item.title}
            </h3>

            <p className="text-gray-400">
              {item.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}