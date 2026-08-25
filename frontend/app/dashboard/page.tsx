"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import useDashboard from "@/hooks/useDashboard";
import StatsCards from "@/components/dashboard/StatsCards";
import DisasterPieChart from "@/components/charts/DisasterPieChart";
import SeverityBarChart from "@/components/charts/SeverityBarChart";
import RecentIncidents from "@/components/tables/RecentIncidents";
import AICommandCenter from "@/components/dashboard/AICommandCenter";


const IncidentMap = dynamic(
  () => import("@/components/map/IncidentMap"),
  {
    ssr: false,
    loading: () => (
      <div className="bg-white rounded-2xl shadow-lg p-10">
        Loading Map...
      </div>
    ),
  }
);

export default function DashboardPage() {
  const { stats, loading } = useDashboard();

  if (loading) {
    return (
      <div className="p-10 text-2xl font-bold">
        Loading Dashboard...
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="p-10 text-red-500">
        Failed to load dashboard data.
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">
        🚀 DisasterSense Dashboard
      </h1>

      <StatsCards stats={stats} />

      <EarlyDetectionCard />
      <Link
  href="/intelligence"
  className="block rounded-xl border p-5 hover:bg-gray-50"
>
  <h2 className="text-xl font-semibold">
    Disaster Intelligence
  </h2>

  <p className="text-sm text-gray-500 mt-1">
    Monitor multi-source disaster information
    using NLP and Gemini AI.
  </p>

  <p className="text-sm mt-4 underline">
    View intelligence feed →
  </p>
</Link>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <DisasterPieChart />
        <SeverityBarChart />
      </div>

      <RecentIncidents />
       <AICommandCenter />
      <IncidentMap />
    </div>
  );
}
function EarlyDetectionCard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "http://127.0.0.1:8000/intelligence/early-detection?city=Wardha"
    )
      .then((response) => response.json())
      .then((response) => {
        setData(response.result);
      })
      .catch((error) => {
        console.error(
          "Early detection error:",
          error
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border p-5">
        Loading early detection...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-xl border p-5">
        Early detection data unavailable.
      </div>
    );
  }

  return (
    <div className="rounded-xl border p-5">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-semibold">
            Early Detection
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Disaster risk monitoring for {data.city}
          </p>
        </div>

        <Link
          href="/early-detection"
          className="text-sm underline"
        >
          View details
        </Link>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">

        <div>
          <p className="text-sm text-gray-500">
            Risk Score
          </p>

          <p className="text-3xl font-bold mt-1">
            {data.risk_score}
            <span className="text-sm font-normal">
              /100
            </span>
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            Risk Level
          </p>

          <p className="text-2xl font-semibold mt-1">
            {data.risk_level}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            Dominant Disaster
          </p>

          <p className="text-2xl font-semibold mt-1">
            {data.dominant_disaster || "None"}
          </p>
        </div>

      </div>

      <div className="mt-5">

        <p className="text-sm text-gray-500">
          Early Warning
        </p>

        <p className="mt-1 text-sm">
          {data.early_warning}
        </p>

      </div>

    </div>
  );
}