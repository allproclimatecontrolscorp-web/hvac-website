"use client";

import { useEffect, useState } from "react";

type WeatherData = {
  temperature: number | null;
  feelsLike: number | null;
  weatherCode: number | null;
};

function getWeatherDescription(code: number | null) {
  if (code === null) return "Weather";

  if (code === 0) return "Clear";
  if (code === 1 || code === 2) return "Mostly Clear";
  if (code === 3) return "Cloudy";

  if (code === 45 || code === 48) return "Fog";

  if (code >= 51 && code <= 57) return "Drizzle";
  if (code >= 61 && code <= 67) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 80 && code <= 82) return "Rain Showers";
  if (code >= 85 && code <= 86) return "Snow Showers";
  if (code >= 95) return "Thunderstorms";

  return "Current Conditions";
}

function getWeatherIcon(code: number | null) {
  if (code === null) return "🌤️";

  if (code === 0) return "☀️";
  if (code === 1 || code === 2) return "🌤️";
  if (code === 3) return "☁️";

  if (code === 45 || code === 48) return "🌫️";

  if (code >= 51 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 80 && code <= 82) return "🌦️";
  if (code >= 85 && code <= 86) return "🌨️";
  if (code >= 95) return "⛈️";

  return "🌤️";
}

export default function WeatherTime() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  const [weather, setWeather] = useState<WeatherData>({
    temperature: null,
    feelsLike: null,
    weatherCode: null,
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "America/New_York",
          hour: "numeric",
          minute: "2-digit",
        })
      );

      setDate(
        now.toLocaleDateString("en-US", {
          timeZone: "America/New_York",
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      );
    };

    updateTime();

    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function loadWeather() {
      try {
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=41.0340&longitude=-73.7629&current=temperature_2m,apparent_temperature,weather_code&temperature_unit=fahrenheit&timezone=America%2FNew_York"
        );

        if (!response.ok) return;

        const data = await response.json();

        setWeather({
          temperature: Math.round(data.current.temperature_2m),
          feelsLike: Math.round(data.current.apparent_temperature),
          weatherCode: data.current.weather_code,
        });
      } catch (error) {
        console.error("Weather unavailable:", error);
      }
    }

    loadWeather();

    const weatherTimer = setInterval(loadWeather, 15 * 60 * 1000);

    return () => clearInterval(weatherTimer);
  }, []);

  return (
    <div className="fixed left-0 top-[105px] z-40 w-full px-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-xl border border-white/10 bg-black/75 px-4 py-2 text-xs text-gray-300 shadow-xl backdrop-blur-xl md:px-6">

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />

          <span className="font-bold text-white">
            Westchester County
          </span>

          <span className="hidden text-gray-600 sm:inline">
            •
          </span>

          <span className="hidden sm:inline">
            {date}
          </span>
        </div>

        <div className="flex items-center gap-4">

          {weather.temperature !== null && (
            <div className="flex items-center gap-2">
              <span>
                {getWeatherIcon(weather.weatherCode)}
              </span>

              <span className="font-bold text-white">
                {weather.temperature}°F
              </span>

              <span className="hidden text-gray-400 md:inline">
                {getWeatherDescription(weather.weatherCode)}
              </span>
            </div>
          )}

          <div className="h-4 w-px bg-white/10" />

          <div className="font-bold text-white">
            {time}
          </div>

        </div>
      </div>
    </div>
  );
}