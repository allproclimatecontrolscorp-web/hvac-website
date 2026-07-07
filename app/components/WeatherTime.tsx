"use client";

import { useEffect, useState } from "react";

export default function WeatherTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "America/New_York",
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    update();

    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-10 rounded-xl bg-black/60 p-5 backdrop-blur border border-white/10 max-w-md">
      <h3 className="text-red-500 font-bold text-lg">
        Westchester County
      </h3>

      <p className="mt-2 text-white text-2xl">
        🕒 {time}
      </p>

      <p className="text-gray-300 mt-2">
        🌤️ Live weather coming next...
      </p>
    </div>
  );
}