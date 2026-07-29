"use client";

import { ShieldAlert } from "lucide-react";

interface SeverityCardProps {
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
}

const severityLevels = [
  {
    id: "critical",
    label: "Critical",
    description: "Immediate action required",
    color: "bg-red-100 text-red-700 border-red-300",
  },
  {
    id: "high",
    label: "High",
    description: "Urgent situation",
    color: "bg-orange-100 text-orange-700 border-orange-300",
  },
  {
    id: "medium",
    label: "Medium",
    description: "Needs attention",
    color: "bg-yellow-100 text-yellow-700 border-yellow-300",
  },
  {
    id: "low",
    label: "Low",
    description: "Informational alerts",
    color: "bg-green-100 text-green-700 border-green-300",
  },
];

export default function SeverityCard({
  selected,
  setSelected,
}: SeverityCardProps) {

  function toggleSeverity(id: string) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-red-100 p-3">
          <ShieldAlert className="h-6 w-6 text-red-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Alert Severity
          </h2>

          <p className="text-sm text-gray-500">
            Choose which alert levels you want to receive.
          </p>
        </div>

      </div>

      <div className="grid gap-4 sm:grid-cols-2">

        {severityLevels.map((item) => {
          const active = selected.includes(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleSeverity(item.id)}
              className={`rounded-2xl border p-5 text-left transition-all ${
                active
                  ? `${item.color} shadow-md`
                  : "border-gray-200 hover:border-red-300 hover:shadow"
              }`}
            >
              <div className="flex items-center justify-between">

                <h3 className="text-lg font-semibold">
                  {item.label}
                </h3>

                {active && (
                  <span className="text-xl">✓</span>
                )}

              </div>

              <p className="mt-2 text-sm opacity-80">
                {item.description}
              </p>

            </button>
          );
        })}

      </div>

    </div>
  );
}