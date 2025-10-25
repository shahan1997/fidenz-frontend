"use client";

import { X, Navigation } from "lucide-react";
import { getWeatherIcon, getCardColor } from "@/lib/weather-utils";

interface City {
  id: number;
  name: string;
  country: string;
}

interface WeatherData {
  coord: { lon: number; lat: number };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  wind: {
    speed: number;
    deg: number;
  };
  visibility: number;
  name: string;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
}

interface CityWeather {
  city: City;
  weather: WeatherData;
}

interface WeatherCardProps {
  cityWeather: CityWeather;
  onClick: () => void;
  onRemove: () => void;
}

const CloudBackground = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
    viewBox="0 0 400 200"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <filter id="blur">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
      </filter>
    </defs>
    {/* Large cloud on left */}
    <ellipse cx="80" cy="60" rx="50" ry="35" fill="white" filter="url(#blur)" />
    <ellipse cx="50" cy="70" rx="40" ry="30" fill="white" filter="url(#blur)" />
    <ellipse
      cx="110"
      cy="75"
      rx="45"
      ry="32"
      fill="white"
      filter="url(#blur)"
    />

    {/* Medium cloud on right */}
    <ellipse
      cx="320"
      cy="100"
      rx="45"
      ry="30"
      fill="white"
      filter="url(#blur)"
    />
    <ellipse
      cx="290"
      cy="110"
      rx="35"
      ry="25"
      fill="white"
      filter="url(#blur)"
    />
    <ellipse
      cx="350"
      cy="115"
      rx="40"
      ry="28"
      fill="white"
      filter="url(#blur)"
    />

    {/* Small cloud bottom right */}
    <ellipse
      cx="350"
      cy="30"
      rx="30"
      ry="20"
      fill="white"
      filter="url(#blur)"
    />
    <ellipse
      cx="330"
      cy="35"
      rx="25"
      ry="18"
      fill="white"
      filter="url(#blur)"
    />
  </svg>
);

export default function WeatherCard({
  cityWeather,
  onClick,
  onRemove,
}: WeatherCardProps) {
  const { city, weather } = cityWeather;
  const temp = Math.round(weather.main.temp);
  const description = weather.weather[0]?.description || "Unknown";
  const cardColor = getCardColor(weather.weather[0]?.main || "");
  const icon = getWeatherIcon(weather.weather[0]?.main || "");

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = () => {
    const now = new Date();
    return (
      now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }) +
      ", " +
      now.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    );
  };

  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
    >
      <div className={`${cardColor} p-8 text-white relative overflow-hidden`}>
        <CloudBackground />

        <div className="relative z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="absolute -top-8 -right-8 p-1 hover:bg-white/20 rounded transition"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex flex-row justify-between items-center w-full">
            <div className="flex flex-col items-center gap-3">
              <h2 className="text-2xl font-bold">
                {city.name}, {city.country}
              </h2>
              <p className="text-sm opacity-90 mb-6">{formatDate()}</p>
            </div>
            <div className="text-6xl font-bold mb-8">{temp}°C</div>
          </div>

          <div className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="text-5xl">{icon}</div>
              <div>
                <p className="text-sm opacity-90 capitalize">{description}</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-bold opacity-75 mt-1">
                Temp Min: {Math.round(weather.main.temp_min)}°C
              </p>
              <p className="text-sm font-bold opacity-75">
                Temp Max: {Math.round(weather.main.temp_max)}°C
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-700 px-8 py-6 text-slate-100 text-sm">
        <div className="grid grid-cols-3 gap-8">
          {/* Left */}
          <div className="space-y-4">
            <div className="flex gap-2">
              <p className="text-sm font-semibold">Pressure:</p>
              <p className="text-sm font-medium">{weather.main.pressure} hPa</p>
            </div>
            <div className="flex gap-2">
              <p className="text-sm font-semibold">Humidity:</p>
              <p className="text-sm font-semibold">{weather.main.humidity}%</p>
            </div>
            <div className="flex gap-2">
              <p className="text-sm font-semibold">Visibility:</p>
              <p className="text-sm font-semibold">
                {(weather.visibility / 1000).toFixed(1)} km
              </p>
            </div>
          </div>

          {/* Center */}
          <div className=" flex flex-col items-center justify-center border-l border-r border-slate-600 px-4">
            <Navigation className="w-10 h-10 text-blue-300 mb-2" />
            <div className="flex gap-1">
              <p className="text-xs">{weather.wind.speed.toFixed(1)} m/s</p>
              <p className="text-xs">{weather.wind.deg}° Degree</p>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-4">
            <div className="flex gap-2">
              <p className="">Sunrise</p>
              <p className="">{formatTime(weather.sys.sunrise)}</p>
            </div>
            <div className="flex gap-2">
              <p className="">Sunset</p>
              <p className="">{formatTime(weather.sys.sunset)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
