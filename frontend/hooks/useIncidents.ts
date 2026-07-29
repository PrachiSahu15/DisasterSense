"use client";

import { useEffect, useState } from "react";
import { getIncidents } from "@/services/incidents";

export default function useIncidents() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

async function fetchIncidents() {
  try {
    setLoading(true);

    console.log("Fetching incidents...");

    const data = await getIncidents();

    console.log(data);

    setIncidents(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    fetchIncidents();

    const interval = setInterval(fetchIncidents, 30000);

    return () => clearInterval(interval);
  }, []);

  return {
  incidents,
  loading,
  fetchIncidents,
};
}