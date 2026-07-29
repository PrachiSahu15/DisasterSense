"use client";

import { MapPin, Navigation } from "lucide-react";

interface AlertLocationCardProps {
  city: string;
  setCity: React.Dispatch<React.SetStateAction<string>>;

  latitude: number | null;
  setLatitude: React.Dispatch<React.SetStateAction<number | null>>;

  longitude: number | null;
  setLongitude: React.Dispatch<React.SetStateAction<number | null>>;

  radius: number;
  setRadius: React.Dispatch<React.SetStateAction<number>>;
}

const radiusOptions = [5, 10, 20, 50, 100];

export default function AlertLocationCard({
  city,
  setCity,
  latitude,
  setLatitude,
  longitude,
  setLongitude,
  radius,
  setRadius,
}: AlertLocationCardProps) {
  function useCurrentLocation() {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setCity("Current Location");
      },
      () => {
        alert("Unable to fetch your location.");
      }
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-red-100 p-3">
          <MapPin className="h-6 w-6 text-red-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Alert Location
          </h2>

          <p className="text-sm text-gray-500">
            Receive alerts near your selected location.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Search City
          </label>

          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
          />
        </div>

        {/* Current Location */}
        <button
          type="button"
          onClick={useCurrentLocation}
          className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 font-medium text-red-700 transition hover:bg-red-100"
        >
          <Navigation className="h-5 w-5" />
          Use Current Location
        </button>

        {/* Radius */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Alert Radius
          </label>

          <select
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200"
          >
            {radiusOptions.map((item) => (
              <option key={item} value={item}>
                {item} km
              </option>
            ))}
          </select>
        </div>

        {/* Coordinates */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-gray-100 p-4">
            <p className="text-sm text-gray-500">Latitude</p>

            <p className="mt-1 font-semibold">
              {latitude ?? "--"}
            </p>
          </div>

          <div className="rounded-xl bg-gray-100 p-4">
            <p className="text-sm text-gray-500">Longitude</p>

            <p className="mt-1 font-semibold">
              {longitude ?? "--"}
            </p>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="flex h-56 items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50">
          <div className="text-center">
            <MapPin className="mx-auto mb-3 h-10 w-10 text-gray-400" />

            <p className="font-medium text-gray-600">
              Interactive Map
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Leaflet map will be integrated here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}