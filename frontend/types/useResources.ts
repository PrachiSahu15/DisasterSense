"use client";

import { useEffect, useState } from "react";
import { getNearbyResources } from "@/services/resources";
import { Resource } from "@/types/resource";

export default function useResources(
  lat: number = 25.4358,
  lon: number = 81.8463,
  type: string = "hospital"
) {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [count, setCount] = useState(0);
  useEffect(() => {
    const fetchResources = async () => {
try {
  setLoading(true);

  const response = await getNearbyResources(
    lat,
    lon,
    type
  );

  setResources(response.data);
  setCount(response.count);

} catch (err) {
  console.error(err);
  setError("Unable to fetch nearby resources.");
} finally {
  setLoading(false);
}
    };

    fetchResources();
  }, [lat, lon, type]);

  return {
    resources,
    loading,
    error,
    count,
  };
}