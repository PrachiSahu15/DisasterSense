"use client";

import {
  MapPin,
  Building2,
  Ruler,
  Globe,
} from "lucide-react";

interface Props {
  total: number;
  city: string;
  radius: number;
  source: string;
}

export default function ResourceStats({
  total,
  city,
  radius,
  source,
}: Props) {
  const cards = [
    {
      title: "Resources",
      value: total,
      icon: Building2,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Current City",
      value: city || "Unknown",
      icon: MapPin,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Search Radius",
      value: `${radius} KM`,
      icon: Ruler,
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Data Source",
      value: source,
      icon: Globe,
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className={`bg-gradient-to-r ${card.color} rounded-3xl p-6 text-white shadow-xl hover:scale-105 transition-transform duration-300`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">{card.title}</p>

                <h2 className="text-3xl font-bold mt-3 break-words">
                  {card.value}
                </h2>
              </div>

              <Icon size={42} />
            </div>
          </div>
        );
      })}
    </div>
  );
}