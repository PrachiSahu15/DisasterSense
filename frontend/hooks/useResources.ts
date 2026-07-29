"use client";

import { useEffect, useState } from "react";
import { getNearbyResources } from "@/services/resources";
import { Resource } from "@/types/resource";

export default function useResources(
  lat: number,
  lon: number,
  type: string
) {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [count, setCount] = useState(0);

  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => {
    if (!lat || !lon) return;

    fetchResources();
  }, [lat, lon, type]);

  async function fetchResources() {
    try {
      setLoading(true);
      setError("");

      console.log("Fetching resources...", {
        lat,
        lon,
        type,
      });

      const response = await getNearbyResources(
        lat,
        lon,
        type
      );

      console.log("API Response:", response);

      setResources(response.data ?? []);
      setCount(response.count ?? 0);

      setCity(response.city ?? "");
      setState(response.state ?? "");
      setCountry(response.country ?? "");
    } catch (err: any) {
      console.error("========== RESOURCE API ERROR ==========");

      console.error(err);

      if (err.response) {
        console.error("Status:", err.response.status);
        console.error("Response:", err.response.data);
      } else if (err.request) {
        console.error("No response received");
        console.error(err.request);
      } else {
        console.error(err.message);
      }

      setError("Unable to fetch nearby resources.");
    } finally {
      setLoading(false);
    }
  }

  return {
    resources,
    loading,
    error,
    count,
    city,
    state,
    country,
  };
}