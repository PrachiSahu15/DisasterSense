"use client";

import { MapPin, LocateFixed } from "lucide-react";

interface LocationSettingsCardProps {
  city: string;
  setCity: React.Dispatch<React.SetStateAction<string>>;

  latitude: number | null;
  setLatitude: React.Dispatch<React.SetStateAction<number | null>>;

  longitude: number | null;
  setLongitude: React.Dispatch<React.SetStateAction<number | null>>;
}

export default function LocationSettingsCard({
  city,
  setCity,
  latitude,
  setLatitude,
  longitude,
  setLongitude,
}: LocationSettingsCardProps) {
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
      },
      () => {
        alert("Unable to retrieve your location.");
      }
    );
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-green-100 p-3">
          <MapPin className="h-6 w-6 text-green-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Location Settings
          </h2>

          <p className="text-sm text-gray-500">
            Set your preferred location for nearby alerts and emergency resources.
          </p>
        </div>

      </div>

      <div className="space-y-6">

        {/* City */}
        <div>

          <label className="mb-2 block text-sm font-medium text-gray-700">
            Preferred City
          </label>

          <input
            type="text"
            placeholder="Enter your city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />

        </div>

        {/* Current Location */}
        <div className="rounded-2xl border border-gray-200 p-4">

          <div className="flex items-center justify-between">

            <div>

              <h3 className="font-semibold text-gray-900">
                Current GPS Location
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Use your device's current location for accurate disaster alerts.
              </p>

            </div>

            <button
              type="button"
              onClick={getCurrentLocation}
              className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 text-white transition hover:bg-green-700"
            >
              <LocateFixed className="h-4 w-4" />
              Detect
            </button>

          </div>

          {(latitude !== null && longitude !== null) && (
            <div className="mt-4 rounded-xl bg-gray-50 p-4">

              <p className="text-sm text-gray-700">
                <span className="font-semibold">Latitude:</span>{" "}
                {latitude.toFixed(6)}
              </p>

              <p className="mt-2 text-sm text-gray-700">
                <span className="font-semibold">Longitude:</span>{" "}
                {longitude.toFixed(6)}
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}