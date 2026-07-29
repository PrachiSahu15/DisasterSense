"use client";

import {
  AlertTriangle,
  Activity,
  CheckCircle2,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";

interface Props {
  stats: any;
}

const cards = (stats: any) => [
  {
    title: "Total Incidents",
    value: stats.total,
    icon: Activity,
    color: "from-blue-500 via-sky-500 to-cyan-500",
    bg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "Active",
    value: stats.active,
    icon: AlertTriangle,
    color: "from-orange-500 via-red-500 to-rose-500",
    bg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    title: "Resolved",
    value: stats.resolved,
    icon: CheckCircle2,
    color: "from-emerald-500 via-green-500 to-teal-500",
    bg: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    title: "High Severity",
    value: stats.high,
    icon: ShieldAlert,
    color: "from-violet-500 via-fuchsia-500 to-pink-500",
    bg: "bg-purple-100",
    iconColor: "text-purple-600",
  },
];

export default function StatsCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7">

      {cards(stats).map((card) => {

        const Icon = card.icon;

        return (

          <div
            key={card.title}
            className="group relative overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >

            {/* Gradient Top Border */}

            <div
              className={`h-2 bg-gradient-to-r ${card.color}`}
            />

            <div className="p-7">

              <div className="flex justify-between items-start">

                <div>

                  <p className="text-slate-500 text-sm font-medium">
                    {card.title}
                  </p>

                  <h2 className="text-5xl font-bold text-slate-800 mt-4">
                    {card.value}
                  </h2>

                </div>

                <div
                  className={`w-16 h-16 rounded-2xl ${card.bg} flex items-center justify-center`}
                >
                  <Icon
                    size={32}
                    className={card.iconColor}
                  />
                </div>

              </div>

              <div className="mt-8 flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <TrendingUp
                    size={18}
                    className="text-green-500"
                  />

                  <span className="text-sm font-medium text-green-600">
                    Live
                  </span>

                </div>

                <span className="text-xs text-slate-400">
                  Updated now
                </span>

              </div>

            </div>

          </div>

        );

      })}

    </div>
  );
}