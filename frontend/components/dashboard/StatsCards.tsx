"use client";

import { Activity, AlertTriangle, CheckCircle, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  stats: {
    total: number;
    active: number;
    resolved: number;
    high: number;
  };
}

const cards = (stats: Props["stats"]) => [
  {
    title: "Total Incidents",
    value: stats.total,
    icon: Activity,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Active",
    value: stats.active,
    icon: AlertTriangle,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Resolved",
    value: stats.resolved,
    icon: CheckCircle,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "High Severity",
    value: stats.high,
    icon: ShieldAlert,
    color: "from-purple-500 to-pink-500",
  },
];

export default function StatsCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {cards(stats).map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.04 }}
            className={`rounded-2xl bg-gradient-to-r ${card.color} p-6 text-white shadow-xl`}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-80">{card.title}</p>

                <h2 className="text-4xl font-bold mt-2">
                  {card.value}
                </h2>
              </div>

              <Icon size={42} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}