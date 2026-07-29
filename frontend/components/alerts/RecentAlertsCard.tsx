"use client";

import {
  Flame,
  CloudRain,
  TriangleAlert,
  Car,
  ChevronRight,
} from "lucide-react";

const alerts = [
  {
    id: 1,
    title: "Fire Alert",
    location: "Civil Lines, Prayagraj",
    severity: "Critical",
    time: "2 min ago",
    icon: Flame,
    color: "text-red-600",
    bg: "bg-red-50",
    badge: "bg-red-100 text-red-700",
  },
  {
    id: 2,
    title: "Heavy Rain Warning",
    location: "Nagpur",
    severity: "High",
    time: "18 min ago",
    icon: CloudRain,
    color: "text-blue-600",
    bg: "bg-blue-50",
    badge: "bg-orange-100 text-orange-700",
  },
  {
    id: 3,
    title: "Road Accident",
    location: "Mumbai Highway",
    severity: "Medium",
    time: "1 hour ago",
    icon: Car,
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    badge: "bg-yellow-100 text-yellow-700",
  },
];

export default function RecentAlertsCard() {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-red-100 p-3">
          <TriangleAlert className="h-6 w-6 text-red-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Alerts
          </h2>

          <p className="text-sm text-gray-500">
            Latest emergency alerts in your monitored areas.
          </p>
        </div>

      </div>

      <div className="space-y-4">

        {alerts.map((alert) => {
          const Icon = alert.icon;

          return (
            <div
              key={alert.id}
              className="flex items-center justify-between rounded-2xl border border-gray-200 p-5 transition hover:border-red-300 hover:shadow"
            >
              <div className="flex items-center gap-4">

                <div className={`rounded-xl p-3 ${alert.bg}`}>
                  <Icon className={`h-6 w-6 ${alert.color}`} />
                </div>

                <div>

                  <div className="flex items-center gap-3">

                    <h3 className="font-semibold text-gray-900">
                      {alert.title}
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${alert.badge}`}
                    >
                      {alert.severity}
                    </span>

                  </div>

                  <p className="mt-1 text-sm text-gray-500">
                    📍 {alert.location}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {alert.time}
                  </p>

                </div>

              </div>

              <button className="flex items-center gap-1 text-red-600 hover:text-red-700">
                View
                <ChevronRight className="h-4 w-4" />
              </button>

            </div>
          );
        })}

      </div>

    </div>
  );
}