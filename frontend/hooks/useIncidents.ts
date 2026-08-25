"use client";

import { useEffect, useState } from "react";
import { getIncidents } from "@/services/incidents";
import {
  getOfflineData,
  saveOfflineData,
} from "../lib/offline-storage";
export default function useIncidents() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  async function fetchIncidents() {
    try {
      setLoading(true);

      const online = navigator.onLine;

      setIsOffline(!online);

      // --------------------------------------------------
      // OFFLINE → LOAD FROM INDEXEDDB
      // --------------------------------------------------

      if (!online) {
        console.log(
          "Offline: loading cached incidents..."
        );

        const cached =
          await getOfflineData<any[]>(
            "incidents"
          );

        if (cached) {
          setIncidents(cached);
        } else {
          setIncidents([]);
          console.log(
            "No cached incidents available."
          );
        }

        return;
      }

      // --------------------------------------------------
      // ONLINE → FETCH FROM BACKEND
      // --------------------------------------------------

      console.log(
        "Online: fetching incidents..."
      );

      const data = await getIncidents();

      console.log(data);

      setIncidents(data);

      // --------------------------------------------------
      // SAVE SUCCESSFUL DATA LOCALLY
      // --------------------------------------------------

      await saveOfflineData(
        "incidents",
        data
      );

      console.log(
        "Incidents cached successfully."
      );

    } catch (error) {
      console.error(
        "Incident fetch failed:",
        error
      );

      // --------------------------------------------------
      // API FAILED → FALLBACK TO CACHE
      // --------------------------------------------------

      console.log(
        "Trying cached incidents..."
      );

      const cached =
        await getOfflineData<any[]>(
          "incidents"
        );

      if (cached) {
        setIncidents(cached);
        setIsOffline(true);

        console.log(
          "Loaded incidents from cache."
        );
      }

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Initial load
    fetchIncidents();

    // --------------------------------------------------
    // ONLINE / OFFLINE EVENTS
    // --------------------------------------------------

    const handleOnline = () => {
      console.log(
        "Internet connection restored."
      );

      setIsOffline(false);

      // Fetch fresh data immediately
      fetchIncidents();
    };

    const handleOffline = () => {
      console.log(
        "Internet connection lost."
      );

      setIsOffline(true);

      // Load cached data
      fetchIncidents();
    };

    window.addEventListener(
      "online",
      handleOnline
    );

    window.addEventListener(
      "offline",
      handleOffline
    );

    // --------------------------------------------------
    // AUTO REFRESH
    // --------------------------------------------------

    const interval = setInterval(() => {
      if (navigator.onLine) {
        fetchIncidents();
      }
    }, 30000);

    return () => {
      clearInterval(interval);

      window.removeEventListener(
        "online",
        handleOnline
      );

      window.removeEventListener(
        "offline",
        handleOffline
      );
    };
  }, []);

  return {
    incidents,
    loading,
    fetchIncidents,
    isOffline,
  };
}