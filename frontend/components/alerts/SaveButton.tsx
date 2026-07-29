"use client";

import { useState } from "react";
import { Loader2, RotateCcw, Save, CheckCircle2 } from "lucide-react";

interface AlertPreferences {
  city: string;
  latitude: number | null;
  longitude: number | null;
  radius: number;
  disasterTypes: string[];
  notificationMethods: {
    push: boolean;
    email: boolean;
    sms: boolean;
  };
  severity: string[];
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
    allowCritical: boolean;
  };
}

interface SaveButtonProps {
  data: AlertPreferences;
}

export default function SaveButton({
  data,
}: SaveButtonProps) {
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    try {
      setLoading(true);

      console.log("Alert Preferences");
      console.log(data);

      /*
        Backend API Call

        await saveAlertPreferences(data);

      */

      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      setSaved(true);

      setTimeout(() => {
        setSaved(false);
      }, 3000);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    window.location.reload();
  }

  return (
    <div className="sticky bottom-5 rounded-3xl border border-gray-200 bg-white p-6 shadow-lg">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h2 className="text-xl font-semibold">
            Save Preferences
          </h2>

          <p className="mt-1 text-gray-500">
            Your alert settings will be used for future emergency notifications.
          </p>

          {saved && (
            <div className="mt-3 flex items-center gap-2 text-green-600">

              <CheckCircle2 className="h-5 w-5" />

              <span className="font-medium">
                Preferences saved successfully.
              </span>

            </div>
          )}

        </div>

        <div className="flex gap-3">

          <button
            type="button"
            onClick={handleReset}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 transition hover:bg-gray-100"
          >
            <RotateCcw className="h-5 w-5" />
            Reset
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-medium text-white transition hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Save Preferences
              </>
            )}
          </button>

        </div>

      </div>

    </div>
  );
}