"use client";

import {
  Flame,
  CloudRain,
  Mountain,
  Car,
  Wind,
  Building2,
  HeartPulse,
  Waves,
} from "lucide-react";

interface DisasterTypeCardProps {
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
}

const disasterTypes = [
  {
    id: "fire",
    label: "Fire",
    icon: Flame,
    color: "text-red-600",
    bg: "bg-red-50",
  },
  {
    id: "flood",
    label: "Flood",
    icon: Waves,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    id: "earthquake",
    label: "Earthquake",
    icon: Mountain,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    id: "storm",
    label: "Storm",
    icon: CloudRain,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    id: "road_accident",
    label: "Road Accident",
    icon: Car,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    id: "landslide",
    label: "Landslide",
    icon: Wind,
    color: "text-yellow-700",
    bg: "bg-yellow-50",
  },
  {
    id: "industrial",
    label: "Industrial Hazard",
    icon: Building2,
    color: "text-gray-700",
    bg: "bg-gray-100",
  },
  {
    id: "medical",
    label: "Medical Emergency",
    icon: HeartPulse,
    color: "text-pink-600",
    bg: "bg-pink-50",
  },
];

export default function DisasterTypeCard({
  selected,
  setSelected,
}: DisasterTypeCardProps) {

  function toggleType(id: string) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Disaster Types
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Select the disasters you want to receive alerts for.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {disasterTypes.map((item) => {
          const Icon = item.icon;
          const active = selected.includes(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleType(item.id)}
              className={`rounded-2xl border p-4 text-left transition-all ${
                active
                  ? "border-red-500 bg-red-50 shadow-md"
                  : "border-gray-200 hover:border-red-300 hover:shadow"
              }`}
            >
              <div className={`mb-3 inline-flex rounded-xl p-3 ${item.bg}`}>
                <Icon className={`h-6 w-6 ${item.color}`} />
              </div>

              <h3 className="font-semibold text-gray-900">
                {item.label}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {active ? "Alerts Enabled" : "Tap to Enable"}
              </p>

            </button>
          );
        })}

      </div>

    </div>
  );
}