"use client";

import dynamic from "next/dynamic";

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