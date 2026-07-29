"use client";

import { useEffect, useState } from "react";
import { getRecentIncidents } from "@/services/dashboard";

interface Incident {
  id: number;
  disaster_type: string;
  severity: string;
  status: string;
  created_at: string;
}

export default function RecentIncidents() {
  const [incidents, setIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getRecentIncidents();
        setIncidents(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-xl font-bold mb-6">
        Recent Incidents
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">

          <thead>
            <tr className="border-b">
              <th className="text-left p-3">Type</th>
              <th className="text-left p-3">Severity</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Date</th>
            </tr>
          </thead>

          <tbody>

            {incidents.map((incident) => (
              <tr
                key={incident.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3">
                  {incident.disaster_type}
                </td>

                <td className="p-3">
                  <span className="px-3 py-1 rounded-full bg-red-100 text-red-600 text-sm">
                    {incident.severity}
                  </span>
                </td>

                <td className="p-3">
                  {incident.status}
                </td>

                <td className="p-3">
                  {new Date(
                    incident.created_at
                  ).toLocaleString()}
                </td>
              </tr>
            ))}

          </tbody>

        </table>
      </div>
    </div>
  );
}