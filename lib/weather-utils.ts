export function getWeatherIcon(weatherMain: string): string {
  const iconMap: { [key: string]: string } = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Smoke: "💨",
    Haze: "🌫️",
    Dust: "🌪️",
    Fog: "🌫️",
    Sand: "🌪️",
    Ash: "💨",
    Squall: "💨",
    Tornado: "🌪️",
  }

  return iconMap[weatherMain] || "🌤️"
}

export function getCardColor(weatherMain: string): string {
  const colorMap: { [key: string]: string } = {
    Clear: "bg-gradient-to-br from-yellow-400 to-orange-500",
    Clouds: "bg-gradient-to-br from-blue-400 to-blue-600",
    Rain: "bg-gradient-to-br from-purple-500 to-purple-700",
    Drizzle: "bg-gradient-to-br from-blue-300 to-blue-500",
    Thunderstorm: "bg-gradient-to-br from-gray-700 to-gray-900",
    Snow: "bg-gradient-to-br from-cyan-300 to-blue-400",
    Mist: "bg-gradient-to-br from-gray-400 to-gray-600",
    Smoke: "bg-gradient-to-br from-gray-500 to-gray-700",
    Haze: "bg-gradient-to-br from-gray-400 to-gray-600",
    Dust: "bg-gradient-to-br from-amber-600 to-amber-800",
    Fog: "bg-gradient-to-br from-gray-400 to-gray-600",
    Sand: "bg-gradient-to-br from-yellow-600 to-amber-700",
    Ash: "bg-gradient-to-br from-gray-600 to-gray-800",
    Squall: "bg-gradient-to-br from-gray-600 to-gray-800",
    Tornado: "bg-gradient-to-br from-gray-800 to-gray-900",
  }

  return colorMap[weatherMain] || "bg-gradient-to-br from-blue-500 to-blue-700"
}

export function getDetailColor(weatherMain: string): string {
  const colorMap: { [key: string]: string } = {
    Clear: "bg-gradient-to-br from-yellow-500 to-orange-600",
    Clouds: "bg-gradient-to-br from-blue-500 to-blue-700",
    Rain: "bg-gradient-to-br from-purple-600 to-purple-800",
    Drizzle: "bg-gradient-to-br from-blue-400 to-blue-600",
    Thunderstorm: "bg-gradient-to-br from-gray-800 to-gray-950",
    Snow: "bg-gradient-to-br from-cyan-400 to-blue-500",
    Mist: "bg-gradient-to-br from-gray-500 to-gray-700",
    Smoke: "bg-gradient-to-br from-gray-600 to-gray-800",
    Haze: "bg-gradient-to-br from-gray-500 to-gray-700",
    Dust: "bg-gradient-to-br from-amber-700 to-amber-900",
    Fog: "bg-gradient-to-br from-gray-500 to-gray-700",
    Sand: "bg-gradient-to-br from-yellow-700 to-amber-800",
    Ash: "bg-gradient-to-br from-gray-700 to-gray-900",
    Squall: "bg-gradient-to-br from-gray-700 to-gray-900",
    Tornado: "bg-gradient-to-br from-gray-900 to-black",
  }

  return colorMap[weatherMain] || "bg-gradient-to-br from-blue-600 to-blue-800"
}
