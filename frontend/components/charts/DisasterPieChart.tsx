"use client";

import { useEffect, useMemo, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { getDisasterTypes } from "@/services/dashboard";

interface DisasterData {
  name: string;
  value: number;
}

const COLORS = [
  "#3B82F6",
  "#EF4444",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#06B6D4",
  "#64748B", // Others
];

export default function DisasterPieChart() {
  const [data, setData] = useState<DisasterData[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await getDisasterTypes();
        setData(result);
      } catch (err) {
        console.error(err);
      }
    }

    fetchData();
  }, []);

  const chartData = useMemo(() => {
    const sorted = [...data].sort((a, b) => b.value - a.value);

    const top = sorted.slice(0, 6);

    const others = sorted
      .slice(6)
      .reduce((sum, item) => sum + item.value, 0);

    if (others > 0) {
      top.push({
        name: "Others",
        value: others,
      });
    }

    return top;
  }, [data]);

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">

      <div className="flex items-center justify-between mb-8">

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            📊 Disaster Distribution
          </h2>

          <p className="text-sm text-slate-500">
            Top disaster categories
          </p>
        </div>

        <div className="bg-blue-100 rounded-xl p-3 text-2xl">
          🌍
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

        <div className="relative h-[320px]">

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">

            <h2 className="text-5xl font-bold text-slate-800">
              {total}
            </h2>

            <p className="text-slate-500">
              Incidents
            </p>

          </div>

          <ResponsiveContainer width="100%" height="100%">

            <PieChart>

              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={75}
                outerRadius={110}
                paddingAngle={4}
              >
                {chartData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

        <div className="space-y-4">

          {chartData.map((item, index) => (

            <div
              key={item.name}
              className="flex items-center justify-between bg-slate-50 rounded-xl p-4 hover:bg-slate-100 transition"
            >

              <div className="flex items-center gap-3">

                <div
                  className="w-4 h-4 rounded-full"
                  style={{
                    background: COLORS[index],
                  }}
                />

                <span className="font-medium text-slate-700">
                  {item.name}
                </span>

              </div>

              <div className="text-right">

                <p className="font-bold text-lg">
                  {item.value}
                </p>

                <p className="text-xs text-slate-500">
                  {((item.value / total) * 100).toFixed(1)}%
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}