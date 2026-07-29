"use client";

import useNews from "@/hooks/useNews";
import useWeather from "@/hooks/useWeather";
import useVision from "@/hooks/useVision";

import {
  Newspaper,
  Satellite,
  CloudRain,
  BrainCircuit,
  MapPinned,
} from "lucide-react";

export default function MissionCard() {
  const news = useNews();
  const weather = useWeather();


  const floodCount = news.filter((n: any) =>
    n.title.toLowerCase().includes("flood")
  ).length;

  const cards = [
    {
      title: "News Intelligence",
      value: news.length,
      subtitle: "Articles Scanned",
      status: `${floodCount} High Risk`,
      icon: Newspaper,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Weather AI",
      value: weather ? `${weather.humidity}%` : "--",
      subtitle: `${weather?.city || ""} Weather`,
      status: weather
        ? `${weather.description} • ${weather.temperature.toFixed(1)}°C`
        : "Loading...",
      icon: CloudRain,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Resources",
      value: "57",
      subtitle: "Available Units",
      status: "All Online",
      icon: MapPinned,
      color: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className={`bg-gradient-to-r ${card.color} rounded-3xl p-6 text-white shadow-xl hover:scale-[1.02] transition`}
            >
              <div className="flex justify-between">
                <div>
                  <p className="text-sm opacity-80">{card.title}</p>

                  <h2 className="text-4xl font-bold mt-2">
                    {card.value}
                  </h2>
                </div>

                <Icon size={42} />
              </div>

              <div className="mt-8">
                <p className="text-lg font-semibold">
                  {card.subtitle}
                </p>

                <p className="text-sm opacity-80 mt-1">
                  {card.status}
                </p>
              </div>
            </div>
          );
        })}
      </div>


        

      </div>

    
  );
}