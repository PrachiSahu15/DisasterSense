"use client";

import { useEffect, useState } from "react";

interface EarlyDetectionResult {
  city: string;
  risk_score: number;
  risk_level: string;
  dominant_disaster: string | null;

  events_last_24_hours: number;
  events_last_7_days: number;
  events_last_30_days: number;

  frequency_score: number;
  trend_score: number;
  severity_score: number;
  weather_score: number;

  disaster_type_frequency: Record<string, number>;

  weather_signals: string[];

  weather: {
    description: string | null;
    temperature: number | null;
    humidity: number | null;
    wind_speed: number | null;
  };

  early_warning: string;
  generated_at: string;
}

export default function EarlyDetectionPage() {
  const [data, setData] =
    useState<EarlyDetectionResult | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const city = "Wardha";

  useEffect(() => {
    fetch(
      `http://127.0.0.1:8000/intelligence/early-detection?city=${city}`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch early detection data");
        }

        return response.json();
      })
      .then((response) => {
        setData(response.result);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load early detection data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <p>Loading early detection analysis...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6">
        <p className="text-red-500">
          {error || "No data available"}
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">

      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold">
          Early Detection
        </h1>

        <p className="text-gray-500 mt-1">
          AI-assisted disaster risk monitoring for {data.city}
        </p>
      </div>

      {/* Risk Overview */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">
            Risk Score
          </p>

          <p className="text-4xl font-bold mt-2">
            {data.risk_score}
          </p>

          <p className="text-sm mt-2">
            out of 100
          </p>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">
            Risk Level
          </p>

          <p className="text-3xl font-bold mt-2">
            {data.risk_level}
          </p>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">
            Dominant Disaster
          </p>

          <p className="text-2xl font-semibold mt-2">
            {data.dominant_disaster || "No dominant event"}
          </p>
        </div>

      </div>

      {/* Event Activity */}

      <div className="rounded-xl border p-5">

        <h2 className="text-xl font-semibold mb-4">
          Recent Disaster Activity
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div>
            <p className="text-sm text-gray-500">
              Last 24 Hours
            </p>

            <p className="text-2xl font-bold">
              {data.events_last_24_hours}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Last 7 Days
            </p>

            <p className="text-2xl font-bold">
              {data.events_last_7_days}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Last 30 Days
            </p>

            <p className="text-2xl font-bold">
              {data.events_last_30_days}
            </p>
          </div>

        </div>
      </div>

      {/* Risk Components */}

      <div className="rounded-xl border p-5">

        <h2 className="text-xl font-semibold mb-4">
          Risk Components
        </h2>

        <div className="space-y-4">

          <RiskBar
            label="Disaster Frequency"
            value={data.frequency_score}
            max={30}
          />

          <RiskBar
            label="Disaster Trend"
            value={data.trend_score}
            max={25}
          />

          <RiskBar
            label="Severity"
            value={data.severity_score}
            max={25}
          />

          <RiskBar
            label="Weather Risk"
            value={data.weather_score}
            max={30}
          />

        </div>
      </div>

      {/* Weather */}

      <div className="rounded-xl border p-5">

        <h2 className="text-xl font-semibold mb-4">
          Current Weather Risk
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <WeatherItem
            label="Condition"
            value={data.weather.description}
          />

          <WeatherItem
            label="Temperature"
            value={
              data.weather.temperature !== null
                ? `${data.weather.temperature}°C`
                : "N/A"
            }
          />

          <WeatherItem
            label="Humidity"
            value={
              data.weather.humidity !== null
                ? `${data.weather.humidity}%`
                : "N/A"
            }
          />

          <WeatherItem
            label="Wind"
            value={
              data.weather.wind_speed !== null
                ? `${data.weather.wind_speed} m/s`
                : "N/A"
            }
          />

        </div>

        {data.weather_signals.length > 0 && (
          <div className="mt-5">

            <p className="font-medium mb-2">
              Detected Weather Signals
            </p>

            <ul className="list-disc pl-5 space-y-1">
              {data.weather_signals.map(
                (signal, index) => (
                  <li key={index}>
                    {signal}
                  </li>
                )
              )}
            </ul>

          </div>
        )}

      </div>

      {/* Early Warning */}

      <div className="rounded-xl border p-5">

        <h2 className="text-xl font-semibold mb-3">
          Early Warning
        </h2>

        <p className="text-gray-700">
          {data.early_warning}
        </p>

      </div>

      {/* Disaster Distribution */}

      <div className="rounded-xl border p-5">

        <h2 className="text-xl font-semibold mb-4">
          Disaster Type Frequency
        </h2>

        <div className="space-y-3">

          {Object.entries(
            data.disaster_type_frequency
          ).map(([type, count]) => (

            <div
              key={type}
              className="flex justify-between border-b pb-2"
            >
              <span>{type}</span>

              <span className="font-semibold">
                {count}
              </span>
            </div>

          ))}

        </div>

      </div>

    </div>
  );
}


function RiskBar({
  label,
  value,
  max,
}: {
  label: string;
  value: number;
  max: number;
}) {
  const percentage =
    Math.min((value / max) * 100, 100);

  return (
    <div>

      <div className="flex justify-between mb-1">
        <span>{label}</span>

        <span>
          {value}/{max}
        </span>
      </div>

      <div className="h-2 rounded-full bg-gray-200">

        <div
          className="h-2 rounded-full bg-blue-600"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}


function WeatherItem({
  label,
  value,
}: {
  label: string;
  value: string | number | null;
}) {
  return (
    <div>

      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="font-semibold mt-1">
        {value || "N/A"}
      </p>

    </div>
  );
}