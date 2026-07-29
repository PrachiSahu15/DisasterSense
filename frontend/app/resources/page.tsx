"use client";

import { useEffect, useState } from "react";

import useResources from "@/hooks/useResources";
import { searchCity } from "@/services/resources";

import ResourceHeader from "@/components/resources/ResourceHeader";
import ResourceStats from "@/components/resources/ResourceStats";
import ResourceFilters from "@/components/resources/ResourceFilters";
import ResourceTable from "@/components/resources/ResourceTable";

interface CityResult {
  city: string;
  state: string;
  country: string;
  lat: number;
  lon: number;
}
const resourceTypes = [
  { label: "🏥 Hospitals", value: "hospital" },
  { label: "🚑 Ambulance", value: "ambulance" },
  { label: "💊 Pharmacy", value: "pharmacy" },
  { label: "🩺 Clinic", value: "clinic" },
  { label: "👨‍⚕️ Doctors", value: "doctor" },
  { label: "👮 Police", value: "police" },
  { label: "🚒 Fire Station", value: "fire_station" },
  { label: "🏠 Shelter", value: "shelter" },
  { label: "⛽ Fuel Station", value: "fuel" },
  { label: "🏧 ATM", value: "atm" },
  { label: "🏦 Bank", value: "bank" },
  { label: "🛒 Supermarket", value: "supermarket" },
  { label: "🏫 School", value: "school" },
  { label: "🎓 University", value: "university" },
  { label: "🚌 Bus Station", value: "bus_station" },
  { label: "🚉 Railway Station", value: "train_station" },
  { label: "✈️ Airport", value: "airport" },
  { label: "🏨 Hotel", value: "hotel" },
];
export default function ResourcesPage() {
  const [location, setLocation] = useState({
    lat: 25.4358,
    lon: 81.8463,
  });

  const [selectedType, setSelectedType] =
    useState("hospital");

  const [search, setSearch] = useState("");

  const [cityQuery, setCityQuery] =
    useState("");

  const [suggestions, setSuggestions] =
    useState<CityResult[]>([]);

  const [showSuggestions, setShowSuggestions] =
    useState(false);

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      () => {
        console.log("Using default location.");
      }
    );
  }, []);

  useEffect(() => {
    if (cityQuery.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const result = await searchCity(cityQuery);
        setSuggestions(result);
      } catch (error) {
        console.error(error);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [cityQuery]);

  const {
    resources,
    loading,
    error,
    count,
    city,
    state,
    country,
  } = useResources(
    location.lat,
    location.lon,
    selectedType
  );

  useEffect(() => {
    if (city) {
      setCityQuery(city);
    }
  }, [city]);

  const filteredResources =
    resources.filter((resource) =>
      resource.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-lg font-medium">
        Loading nearby resources...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        {error}
      </div>
    );
  }
    return (
    <main className="p-8 space-y-8">
      <ResourceHeader onAdd={() => {}} />

      {/* Summary */}
      <section className="space-y-4">
        <h2 className="text-4xl font-bold">
          {count} Nearby{" "}
          {selectedType
            .replace("_", " ")
            .replace(/\b\w/g, (c) => c.toUpperCase())}
        </h2>

        <div className="flex items-center gap-2 text-gray-600 text-lg">
          📍 {city}, {state}, {country}
        </div>

        {/* Search Any City */}
        <div className="relative max-w-md">
          <label className="block font-semibold mb-2">
            Search City
          </label>

          <input
            type="text"
            placeholder="Search any city..."
            value={cityQuery}
            onChange={(e) => {
              setCityQuery(e.target.value);
              setShowSuggestions(true);
            }}
            className="w-full rounded-lg border px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {showSuggestions &&
            suggestions.length > 0 && (
              <div className="absolute z-20 mt-2 w-full rounded-lg border bg-white shadow-lg max-h-64 overflow-y-auto">
                {suggestions.map((item, index) => (
                  <button
                    key={`${item.city}-${item.lat}-${index}`}
                    type="button"
                    onClick={() => {
                      setLocation({
                        lat: item.lat,
                        lon: item.lon,
                      });

                      setCityQuery(item.city);
                      setSuggestions([]);
                      setShowSuggestions(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-gray-100 border-b last:border-b-0"
                  >
                    <div className="font-medium">
                      {item.city}
                    </div>

                    <div className="text-sm text-gray-500">
                      {item.state}, {item.country}
                    </div>
                  </button>
                ))}
              </div>
            )}
        </div>

        <div className="max-w-sm">
  <label className="block font-semibold mb-2">
    Resource Type
  </label>

  <select
    value={selectedType}
    onChange={(e) => setSelectedType(e.target.value)}
    className="w-full rounded-lg border px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    {resourceTypes.map((type) => (
      <option
        key={type.value}
        value={type.value}
      >
        {type.label}
      </option>
    ))}
  </select>
</div>

      </section>

      {/* Stats */}
      <ResourceStats
        total={count}
        city={city}
        radius={10}
        source="Geoapify"
      />

      {/* Search Resources */}
      <ResourceFilters
        search={search}
        onSearch={setSearch}
      />

      {/* Resource Table */}
      <ResourceTable
        resources={filteredResources}
      />
    </main>
  );
}