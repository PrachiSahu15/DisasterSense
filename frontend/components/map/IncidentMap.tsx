"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import api from "@/services/api";

const LeafletMap = dynamic(
  () => import("./LeafletMap"),
  {
    ssr: false,
    loading: () => (
      <div className="bg-white rounded-3xl shadow-lg p-10 h-[650px] flex items-center justify-center">
        Loading Mission Map...
      </div>
    ),
  }
);

interface Incident {
  id: number;
  disaster_type: string;
  severity: string;
  status: string;
  latitude: number;
  longitude: number;
}

export default function IncidentMap() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchIncidents() {
      try {
        const response = await api.get("/incidents");
        setIncidents(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchIncidents();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-3xl shadow-lg p-10 h-[650px] flex items-center justify-center">
        Loading Mission Map...
      </div>
    );
  }

  return <LeafletMap incidents={incidents} />;
}