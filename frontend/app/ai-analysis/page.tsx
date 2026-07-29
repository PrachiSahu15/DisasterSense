"use client";

import MissionCard from "../../components/ai/MissionCard";
import AgentStatus from "../../components/ai/AgentStatus";
import VisionCard from "../../components/ai/VisionCard";

export default function AIAnalysisPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-5xl font-bold text-gray-900">
          🌍 AI Mission Control
        </h1>

        <p className="mt-2 text-lg text-gray-500">
          Multi-Agent Disaster Intelligence Center
        </p>
      </div>

      {/* Top Dashboard Cards */}
      <MissionCard />

      {/* AI Agents + Live Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <AgentStatus />

        <div className="bg-white rounded-3xl shadow-xl p-6">

          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            🌍 Live Intelligence Feed
          </h2>

          <div className="space-y-5">

            <div className="border-l-4 border-red-500 pl-4">
              <p className="font-semibold text-gray-900">
                🔥 Fire detected near Mumbai
              </p>

              <p className="text-sm text-gray-500">
                2 minutes ago
              </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <p className="font-semibold text-gray-900">
                🌊 Flood warning in Assam
              </p>

              <p className="text-sm text-gray-500">
                6 minutes ago
              </p>
            </div>

            <div className="border-l-4 border-yellow-500 pl-4">
              <p className="font-semibold text-gray-900">
                🌪 Cyclone intensity increasing
              </p>

              <p className="text-sm text-gray-500">
                10 minutes ago
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Vision AI */}
      <VisionCard />

    </div>
  );
}