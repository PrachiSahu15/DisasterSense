"use client";

import { useEffect, useState } from "react";
import {
  getSettings,
  updateSettings,
  Settings,
} from "@/services/settings";

export function useSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const loadSettings = async () => {
    try {
      setLoading(true);

      const data = await getSettings();

      setSettings(data);

      setError(null);
    } catch (err) {
      console.error(err);

      setError("Failed to load settings.");
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async (updatedSettings: Settings) => {
    try {
      setLoading(true);

      const data = await updateSettings(updatedSettings);

      setSettings(data);

      return true;
    } catch (err) {
      console.error(err);

      setError("Failed to save settings.");

      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  return {
    settings,
    loading,
    error,
    loadSettings,
    saveSettings,
  };
}