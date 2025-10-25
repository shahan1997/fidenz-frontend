"use client";

import { useState, useEffect } from "react";
import { LogOut, CloudSun, X } from "lucide-react";
import WeatherCard from "./weather-card";
import WeatherDetail from "./weather-detail";
import Footer from "./Footer";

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

export default function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [weatherData, setWeatherData] = useState<CityWeather[]>([]);
  const [selectedCity, setSelectedCity] = useState<CityWeather | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchWeatherData();
  }, []);

  const fetchWeatherData = async () => {
    try {
      setIsLoading(true);
      setError("");
      const token = localStorage.getItem("auth_token");

      const response = await fetch(
        "http://localhost:5000/api/weather/weather/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError("Failed to load weather data. Please try again.");
      console.error("Fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredWeatherData = weatherData.filter((item) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      item.city.name.toLowerCase().includes(searchLower) ||
      item.city.country.toLowerCase().includes(searchLower)
    );
  });

  const handleLogout = () => {
    onLogout();
  };

  const handleRemoveCity = (cityId: number) => {
    setWeatherData(weatherData.filter((w) => w.city.id !== cityId));
    if (selectedCity?.city.id === cityId) {
      setSelectedCity(null);
    }
  };

  if (selectedCity) {
    return (
      <WeatherDetail
        cityWeather={selectedCity}
        onBack={() => setSelectedCity(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 pb-16">
      <header className="sticky top-0 z-20 bg-gradient-to-b from-slate-900/90 to-transparent backdrop-blur-sm border-b border-blue-500/20 py-6">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-center relative">
          <div className="flex items-center gap-3">
            <CloudSun className="w-10 h-10 text-blue-300" />
            <h1 className="text-3xl font-bold text-white">Weather App</h1>
          </div>

          <button
            onClick={handleLogout}
            className="absolute right-6 flex items-center gap-2 px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg transition font-medium text-sm"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </header>

      <main className="relative z-10 flex flex-col items-center py-12 px-6">
        <div className="w-full max-w-2xl mb-12">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Enter a city"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 bg-slate-700 text-white placeholder-slate-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <button className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition font-medium text-base">
              Search
            </button>
          </div>
        </div>

        {error && (
          <div className="w-full max-w-6xl mb-8">
            <div className="p-5 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200">
              {error}
            </div>
          </div>
        )}

        <div className="w-full max-w-6xl">
          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <div className="text-white text-xl">Loading weather data...</div>
            </div>
          ) : filteredWeatherData.length === 0 ? (
            <div className="flex items-center justify-center py-24">
              <div className="text-center">
                <CloudSun className="w-20 h-20 text-blue-300 mx-auto mb-6 opacity-50" />
                <p className="text-white text-xl font-semibold mb-2">
                  {searchQuery ? "No cities found" : "No cities available"}
                </p>
                <p className="text-slate-400 text-base">
                  {searchQuery
                    ? "Try a different search"
                    : "Weather data will appear here"}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredWeatherData.map((item) => (
                <WeatherCard
                  key={item.city.id}
                  cityWeather={item}
                  onClick={() => setSelectedCity(item)}
                  onRemove={() => handleRemoveCity(item.city.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
