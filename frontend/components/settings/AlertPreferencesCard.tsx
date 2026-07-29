"use client";

import { Bell } from "lucide-react";

interface AlertPreferencesCardProps {
  disasterTypes: string[];
  setDisasterTypes: React.Dispatch<React.SetStateAction<string[]>>;

  notificationMethods: string[];
  setNotificationMethods: React.Dispatch<React.SetStateAction<string[]>>;

  alertRadius: number;
  setAlertRadius: React.Dispatch<React.SetStateAction<number>>;

  quietHours: boolean;
  setQuietHours: React.Dispatch<React.SetStateAction<boolean>>;
}

const disasterOptions = [
  "Fire",
  "Flood",
  "Earthquake",
  "Cyclone",
  "Landslide",
  "Industrial Accident",
];

const notificationOptions = [
  "Push",
  "Email",
  "SMS",
];

const radiusOptions = [5, 10, 20, 50, 100];

export default function AlertPreferencesCard({
  disasterTypes,
  setDisasterTypes,
  notificationMethods,
  setNotificationMethods,
  alertRadius,
  setAlertRadius,
  quietHours,
  setQuietHours,
}: AlertPreferencesCardProps) {
  function toggleDisaster(type: string) {
    setDisasterTypes((prev) =>
      prev.includes(type)
        ? prev.filter((item) => item !== type)
        : [...prev, type]
    );
  }

  function toggleNotification(method: string) {
    setNotificationMethods((prev) =>
      prev.includes(method)
        ? prev.filter((item) => item !== method)
        : [...prev, method]
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-red-100 p-3">
          <Bell className="h-6 w-6 text-red-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Alert Preferences
          </h2>

          <p className="text-sm text-gray-500">
            Customize the disaster alerts you want to receive.
          </p>
        </div>

      </div>

      <div className="space-y-8">

        {/* Disaster Types */}
        <div>

          <label className="mb-3 block text-sm font-medium text-gray-700">
            Disaster Types
          </label>

          <div className="flex flex-wrap gap-3">
            {disasterOptions.map((type) => {
              const selected = disasterTypes.includes(type);

              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggleDisaster(type)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    selected
                      ? "border-red-500 bg-red-100 text-red-700"
                      : "border-gray-300 hover:border-red-300"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>

        </div>

        {/* Notification Methods */}
        <div>

          <label className="mb-3 block text-sm font-medium text-gray-700">
            Notification Methods
          </label>

          <div className="flex flex-wrap gap-3">
            {notificationOptions.map((method) => {
              const selected =
                notificationMethods.includes(method);

              return (
                <button
                  key={method}
                  type="button"
                  onClick={() =>
                    toggleNotification(method)
                  }
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    selected
                      ? "border-blue-500 bg-blue-100 text-blue-700"
                      : "border-gray-300 hover:border-blue-300"
                  }`}
                >
                  {method}
                </button>
              );
            })}
          </div>

        </div>

        {/* Radius */}
        <div>

          <label className="mb-2 block text-sm font-medium text-gray-700">
            Alert Radius
          </label>

          <select
            value={alertRadius}
            onChange={(e) =>
              setAlertRadius(Number(e.target.value))
            }
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
          >
            {radiusOptions.map((radius) => (
              <option
                key={radius}
                value={radius}
              >
                {radius} km
              </option>
            ))}
          </select>

        </div>

        {/* Quiet Hours */}
        <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-4">

          <div>
            <h3 className="font-semibold text-gray-900">
              Quiet Hours
            </h3>

            <p className="text-sm text-gray-500">
              Pause non-critical notifications.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setQuietHours(!quietHours)
            }
            className={`relative h-7 w-14 rounded-full transition ${
              quietHours
                ? "bg-red-600"
                : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                quietHours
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