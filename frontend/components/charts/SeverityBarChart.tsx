"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Bar,
  Cell,
} from "recharts";
import { getSeverity } from "@/services/dashboard";

interface SeverityData {
  severity: string;
  count: number;
}

const COLORS = {
  Unknown: "#94A3B8",
  Low: "#22C55E",
  Moderate: "#FACC15",
  High: "#F97316",
  Critical: "#EF4444",
};

export default function SeverityBarChart() {
  const [data, setData] = useState<SeverityData[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await getSeverity();

        // Sort in meaningful order
        const order = ["Unknown", "Low", "Moderate", "High", "Critical"];

        result.sort(
          (a: SeverityData, b: SeverityData) =>
            order.indexOf(a.severity) - order.indexOf(b.severity)
        );

        setData(result);
      } catch (err) {
        console.error(err);
      }
    }

    fetchData();
  }, []);

  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 hover:shadow-2xl transition-all duration-300">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            📈 Severity Analysis
          </h2>

          <p className="text-sm text-slate-500">
            Incidents grouped by severity
          </p>
        </div>

        <div className="bg-red-100 rounded-xl p-3 text-2xl">
          🚨
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Chart */}
        <div className="lg:col-span-2 h-[320px]">

          <ResponsiveContainer width="100%" height="100%">

            <BarChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: -20,
                bottom: 0,
              }}
            >

              <CartesianGrid
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis dataKey="severity" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar
                dataKey="count"
                radius={[12, 12, 0, 0]}
              >
                {data.map((item, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[item.severity as keyof typeof COLORS] ??
                      "#3B82F6"
                    }
                  />
                ))}
              </Bar>

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* Summary */}
        <div className="space-y-4">

          <div className="bg-slate-50 rounded-2xl p-5 text-center">

            <h3 className="text-4xl font-bold text-slate-800">
              {total}
            </h3>

            <p className="text-slate-500">
              Total Incidents
            </p>

          </div>

          {data.map((item) => (

            <div
              key={item.severity}
              className="flex items-center justify-between bg-slate-50 rounded-xl p-4 hover:bg-slate-100 transition"
            >

              <div className="flex items-center gap-3">

                <div
                  className="w-4 h-4 rounded-full"
                  style={{
                    background:
                      COLORS[item.severity as keyof typeof COLORS] ??
                      "#3B82F6",
                  }}
                />

                <span className="font-medium">
                  {item.severity}
                </span>

              </div>

              <span className="font-bold text-lg">
                {item.count}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}