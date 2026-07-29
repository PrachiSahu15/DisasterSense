"use client";

import {
  Newspaper,
  Image,
  CloudRain,
  BrainCircuit,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const agents = [
  {
    name: "News Agent",
    status: "Running",
    progress: 100,
    icon: Newspaper,
    color: "bg-green-500",
  },
  {
    name: "Vision Agent",
    status: "Analyzing",
    progress: 72,
    icon: Image,
    color: "bg-blue-500",
  },
  {
    name: "Weather Agent",
    status: "Processing",
    progress: 55,
    icon: CloudRain,
    color: "bg-yellow-500",
  },
  {
    name: "Coordinator AI",
    status: "Generating Response",
    progress: 88,
    icon: BrainCircuit,
    color: "bg-purple-500",
  },
];

export default function AgentStatus() {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          🤖 AI Agents
        </h2>

        <CheckCircle2
          className="text-green-500"
          size={28}
        />

      </div>

      <div className="space-y-6">

        {agents.map((agent) => {

          const Icon = agent.icon;

          return (

            <div key={agent.name}>

              <div className="flex justify-between mb-2">

                <div className="flex items-center gap-3">

                  <Icon size={22} />

                  <span className="font-semibold">

                    {agent.name}

                  </span>

                </div>

                <div className="flex items-center gap-2">

                  <Loader2
                    className="animate-spin text-blue-500"
                    size={18}
                  />

                  <span className="text-sm text-gray-500">

                    {agent.status}

                  </span>

                </div>

              </div>

              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">

                <div
                  className={`${agent.color} h-full rounded-full transition-all duration-1000`}
                  style={{
                    width: `${agent.progress}%`,
                  }}
                />

              </div>

            </div>

          );

        })}

      </div>
    </div>
  );
}