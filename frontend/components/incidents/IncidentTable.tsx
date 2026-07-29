"use client";

import { useState } from "react";
import IncidentDetailsModal from "./IncidentDetailsModal";

interface Props {
  incidents: any[];
}

export default function IncidentTable({ incidents }: Props) {
  const [selectedIncident, setSelectedIncident] = useState<any>(null);

  if (incidents.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">

        <div className="text-6xl mb-4">
          📭
        </div>

        <h2 className="text-2xl font-bold">
          No Incidents Found
        </h2>

        <p className="text-gray-500 mt-2">
          Try changing the filters.
        </p>

      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4">Type</th>

              <th className="p-4">Severity</th>

              <th className="p-4">Status</th>

              <th className="p-4">Created</th>

              <th className="p-4">Summary</th>

              <th className="p-4">Action</th>

            </tr>

          </thead>

          <tbody>

            {incidents.map((incident) => (

              <tr
                key={incident.id}
                className="border-t hover:bg-gray-50"
              >

                <td className="p-4 font-semibold">
                  {incident.disaster_type}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-white ${
                      incident.severity === "Critical"
                        ? "bg-red-600"
                        : incident.severity === "High"
                        ? "bg-orange-500"
                        : incident.severity === "Moderate"
                        ? "bg-yellow-500"
                        : "bg-green-600"
                    }`}
                  >
                    {incident.severity}
                  </span>

                </td>

                <td className="p-4">
                  {incident.status}
                </td>

                <td className="p-4">
                  {new Date(
                    incident.created_at
                  ).toLocaleDateString()}
                </td>

                <td className="p-4 max-w-sm truncate">
                  {incident.summary}
                </td>

                <td className="p-4">

                  <button
                    onClick={() => setSelectedIncident(incident)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  >
                    View
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <IncidentDetailsModal
        incident={selectedIncident}
        onClose={() => setSelectedIncident(null)}
      />
    </>
  );
}