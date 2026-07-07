"use client";

import { useEffect, useState } from "react";
import WeatherTime from "./WeatherTime";

const images = [
  "/hero1.jpg",
  "/hero2.jpg",
  "/hero3.jpg",
  "/hero4.jpg",
  "/hero5.jpg",
  "/hero6.jpg",
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background Slideshow */}
      {images.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentImage ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${image})`,
          }}
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Red Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-red-950/40"></div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-20 text-white">
        <WeatherTime />

        <p className="mt-8 inline-block rounded-full border border-red-500/40 bg-red-600/10 px-5 py-2 text-sm font-black tracking-[4px] text-red-400">
          WESTCHESTER COUNTY HVAC EXPERTS
        </p>

        <h1 className="mt-8 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
          Luxury HVAC
          <br />
          Done Right.
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-9 text-gray-300">
          Premium heating, cooling, boilers, heat pumps, mini splits,
          water heaters and commercial HVAC solutions throughout
          Westchester County.
        </p>

        <div className="mt-12 flex flex-wrap gap-5">
          <a
            href="tel:9144794884"
            className="rounded-2xl bg-red-600 px-8 py-5 text-lg font-black shadow-xl transition duration-300 hover:scale-105 hover:bg-red-700"
          >
            📞 Call Now
          </a>

          <a
            href="#contact"
            className="rounded-2xl border border-white/20 bg-white/10 px-8 py-5 text-lg font-black backdrop-blur transition duration-300 hover:bg-white hover:text-black"
          >
            Free Estimate
          </a>
        </div>

        <div className="mt-16 grid max-w-4xl gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <div className="text-4xl">⭐⭐⭐⭐⭐</div>
            <p className="mt-3 font-black">24+ Five-Star Reviews</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <div className="text-4xl">🚨</div>
            <p className="mt-3 font-black">Emergency Service</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <div className="text-4xl">🛠️</div>
            <p className="mt-3 font-black">Luxury Installations</p>
          </div>
        </div>
      </div>
    </section>
  );
}