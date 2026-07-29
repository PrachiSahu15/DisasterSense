"use client";

import { MoonStar } from "lucide-react";

interface QuietHours {
  enabled: boolean;
  start: string;
  end: string;
  allowCritical: boolean;
}

interface QuietHoursCardProps {
  quietHours: QuietHours;
  setQuietHours: React.Dispatch<React.SetStateAction<QuietHours>>;
}

export default function QuietHoursCard({
  quietHours,
  setQuietHours,
}: QuietHoursCardProps) {
  function updateField<K extends keyof QuietHours>(
    key: K,
    value: QuietHours[K]
  ) {
    setQuietHours((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-indigo-100 p-3">
          <MoonStar className="h-6 w-6 text-indigo-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Quiet Hours
          </h2>

          <p className="text-sm text-gray-500">
            Pause non-critical notifications during selected hours.
          </p>
        </div>

      </div>

      <div className="space-y-6">

        {/* Enable Quiet Hours */}
        <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-5">

          <div>
            <h3 className="font-semibold text-gray-900">
              Enable Quiet Hours
            </h3>

            <p className="text-sm text-gray-500">
              Silence notifications during your preferred time.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              updateField("enabled", !quietHours.enabled)
            }
            className={`relative h-7 w-14 rounded-full transition ${
              quietHours.enabled
                ? "bg-indigo-600"
                : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                quietHours.enabled
                  ? "left-8"
                  : "left-1"
              }`}
            />
          </button>

        </div>

        {/* Time Selection */}
        <div className="grid gap-5 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Start Time
            </label>

            <input
              type="time"
              value={quietHours.start}
              disabled={!quietHours.enabled}
              onChange={(e) =>
                updateField("start", e.target.value)
              }
              className="w-full rounded-xl border border-gray-300 px-4 py-3 disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              End Time
            </label>

            <input
              type="time"
              value={quietHours.end}
              disabled={!quietHours.enabled}
              onChange={(e) =>
                updateField("end", e.target.value)
              }
              className="w-full rounded-xl border border-gray-300 px-4 py-3 disabled:bg-gray-100"
            />
          </div>

        </div>

        {/* Allow Critical Alerts */}
        <div className="flex items-center justify-between rounded-2xl border border-red-200 bg-red-50 p-5">

          <div>
            <h3 className="font-semibold text-red-700">
              Allow Critical Alerts
            </h3>

            <p className="text-sm text-red-600">
              Critical emergencies will always notify you.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              updateField(
                "allowCritical",
                !quietHours.allowCritical
              )
            }
            className={`relative h-7 w-14 rounded-full transition ${
              quietHours.allowCritical
                ? "bg-red-600"
                : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                quietHours.allowCritical
                  ? "left-8"
                  : "left-1"
              }`}
            />
          </button>

        </div>

      </div>

    </div>
  );
}