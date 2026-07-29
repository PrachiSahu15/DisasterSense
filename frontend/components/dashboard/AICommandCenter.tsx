"use client";

import {
  Cpu,
  Database,
  BrainCircuit,
  Activity,
  Clock3,
  Wifi,
} from "lucide-react";

export default function AICommandCenter() {
  const status = [
    {
      title: "Gemini AI",
      value: "Connected",
      icon: BrainCircuit,
      color: "text-green-500",
    },
    {
      title: "Backend API",
      value: "Online",
      icon: Activity,
      color: "text-green-500",
    },
    {
      title: "PostgreSQL",
      value: "Connected",
      icon: Database,
      color: "text-green-500",
    },
    {
      title: "Scheduler",
      value: "Running",
      icon: Cpu,
      color: "text-green-500",
    },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold">
          🤖 AI Command Center
        </h2>

        <Wifi className="text-green-500" size={28} />

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {status.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="flex justify-between items-center rounded-2xl border p-5 hover:shadow-lg transition"
            >

              <div>

                <p className="text-gray-500">
                  {item.title}
                </p>

                <h3 className={`font-bold text-lg ${item.color}`}>
                  {item.value}
                </h3>

              </div>

              <Icon
                size={38}
                className={item.color}
              />

            </div>

          );
        })}

      </div>

      <div className="mt-8 flex justify-between items-center border-t pt-6">

        <div className="flex items-center gap-3">

          <Clock3
            className="text-blue-500"
            size={22}
          />

          <span>
            Last Sync:
            <b> 2 min ago</b>
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Clock3
            className="text-orange-500"
            size={22}
          />

          <span>
            Next Sync:
            <b> 28 sec</b>
          </span>

        </div>

      </div>

    </div>
  );
}