"use client";

import { ArrowLeft } from "lucide-react";
import { getWeatherIcon, getDetailColor } from "@/lib/weather-utils";
import { CloudSun, Navigation } from "lucide-react";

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

interface WeatherDetailProps {
  cityWeather: CityWeather;
  onBack: () => void;
}

export default function WeatherDetail({
  cityWeather,
  onBack,
}: WeatherDetailProps) {
  const { city, weather } = cityWeather;
  const temp = Math.round(weather.main.temp);
  const description = weather.weather[0]?.description || "Unknown";
  const detailColor = getDetailColor(weather.weather[0]?.main || "");
  const icon = getWeatherIcon(weather.weather[0]?.main || "");

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getWindDirection = (degrees: number) => {
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  return (
    <div className="min-h-screen pb-16">
      <div className="flex items-center justify-center pt-4 gap-3">
        <CloudSun className="w-10 h-10 text-blue-300" />
        <h1 className="text-3xl font-bold text-white">Weather App</h1>
      </div>
      <div className="max-w-4xl mx-auto px-6 py-8 relative z-10">
        <div className={`rounded-lg overflow-hidden shadow-2xl ${detailColor}`}>
          <div className="p-12 text-white relative">
            <button
              onClick={onBack}
              className="absolute top-6 left-6 p-2 hover:bg-white/20 rounded-lg transition text-white inline-flex items-center"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>

            <div className="text-center mb-12 mt-4">
              <h1 className="text-4xl font-bold mb-2">
                {city.name}, {city.country}
              </h1>
              <p className="text-lg opacity-90">
                {new Date().toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                am,{" "}
                {new Date().toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-8">
              <div className="flex items-center justify-center gap-12">
                <div className="flex flex-col items-center">
                  <div className="text-7xl mb-4">{icon}</div>
                  <p className="text-xl opacity-90 capitalize">{description}</p>
                </div>

                <div className="w-1 h-24 bg-white/30"></div>

                <div className="flex flex-col items-center">
                  <div className="text-8xl font-bold mb-4">{temp}°C</div>
                  <div className="text-right">
                    <p className="text-base opacity-90">
                      Temp Min: {Math.round(weather.main.temp_min)}°C
                    </p>
                    <p className="text-base opacity-90">
                      Temp Max: {Math.round(weather.main.temp_max)}°C
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-700/60 px-12 py-10 text-white">
            <div className="grid grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="flex gap-2">
                  <p className="text-sm font-semibold">Pressure:</p>
                  <p className="text-sm font-medium">
                    {weather.main.pressure} hPa
                  </p>
                </div>
                <div className="flex gap-2">
                  <p className="text-sm font-semibold">Humidity:</p>
                  <p className="text-sm font-medium">
                    {weather.main.humidity}%
                  </p>
                </div>
                <div className="flex gap-2">
                  <p className="text-sm font-semibold">Visibility:</p>
                  <p className="text-sm font-medium">
                    {(weather.visibility / 1000).toFixed(1)} km
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <Navigation className="w-10 h-10 text-blue-300 mb-2" />

                <p className="text-base opacity-90">
                  {weather.wind.speed.toFixed(1)} m/s {weather.wind.deg} Degree
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <p className="text-sm font-semibold">Sunrise:</p>
                  <p className="text-sm font-medium">
                    {formatTime(weather.sys.sunrise)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <p className="text-sm font-semibold">Sunset:</p>
                  <p className="text-sm font-medium">
                    {formatTime(weather.sys.sunset)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
