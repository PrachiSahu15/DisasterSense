"use client";

import { useEffect, useMemo, useState } from "react";

interface IntelligenceItem {
  id?: number;
  source: string;
  type?: string;
  disaster_type?: string;
  title?: string;
  description?: string;
  location?: string;
  severity?: string;
  confidence?: number;
  summary?: string;
  recommendation?: string;
  timestamp?: string;
  url?: string;
  image?: string;

  nlp_analysis?: {
    disaster_types?: string[];
    locations?: string[];
    keywords?: string[];
    entities?: unknown[];
  };

  ai_analysis?: {
    disaster_type?: string;
    severity?: string;
    confidence?: number;
    summary?: string;
    recommendation?: string;
  };
}

export default function IntelligencePage() {
  const [items, setItems] = useState<IntelligenceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState("");

  const [sourceFilter, setSourceFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [search, setSearch] = useState("");

  const fetchIntelligence = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://127.0.0.1:8000/intelligence/ai-feed"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch intelligence feed");
      }

      const data = await response.json();

      setItems(data.feed || []);
    } catch (error) {
      console.error(error);
      setError("Unable to load disaster intelligence.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIntelligence();
  }, []);

  const syncIntelligence = async () => {
    try {
      setSyncing(true);
      setError("");

      const response = await fetch(
        "http://127.0.0.1:8000/intelligence/sync?city=Wardha",
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error("Synchronization failed");
      }

      await response.json();

      await fetchIntelligence();
    } catch (error) {
      console.error(error);
      setError("Unable to synchronize disaster intelligence.");
    } finally {
      setSyncing(false);
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const ai = item.ai_analysis;

      const disasterType =
        ai?.disaster_type ||
        item.disaster_type ||
        item.type ||
        "";

      const severity =
        ai?.severity ||
        item.severity ||
        "Unknown";

      const searchText = [
        item.title,
        item.description,
        item.location,
        item.source,
        disasterType,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSource =
        sourceFilter === "All" ||
        item.source === sourceFilter;

      const matchesSeverity =
        severityFilter === "All" ||
        severity === severityFilter;

      const matchesSearch =
        search.trim() === "" ||
        searchText.includes(search.toLowerCase());

      return (
        matchesSource &&
        matchesSeverity &&
        matchesSearch
      );
    });
  }, [
    items,
    sourceFilter,
    severityFilter,
    search,
  ]);

  const highRiskCount = items.filter((item) => {
    const severity =
      item.ai_analysis?.severity ||
      item.severity ||
      "";

    return (
      severity === "High" ||
      severity === "Critical"
    );
  }).length;

  const criticalCount = items.filter((item) => {
    const severity =
      item.ai_analysis?.severity ||
      item.severity ||
      "";

    return severity === "Critical";
  }).length;

  if (loading) {
    return (
      <div className="p-6">
        <p>Loading disaster intelligence...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold">
            Disaster Intelligence
          </h1>

          <p className="text-gray-500 mt-1">
            Multi-source disaster monitoring with NLP and Gemini AI
          </p>
        </div>

        <button
          onClick={syncIntelligence}
          disabled={syncing}
          className="rounded-lg border px-4 py-2 font-medium hover:bg-gray-50 disabled:opacity-50"
        >
          {syncing
            ? "Synchronizing..."
            : "Sync Intelligence"}
        </button>

      </div>

      {/* ERROR */}

      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

        <StatCard
          title="Total Events"
          value={items.length}
        />

        <StatCard
          title="News"
          value={
            items.filter(
              (item) =>
                item.source === "NewsAPI"
            ).length
          }
        />

        <StatCard
          title="High Risk"
          value={highRiskCount}
        />

        <StatCard
          title="Critical"
          value={criticalCount}
        />

      </div>

      {/* FILTERS */}

      <div className="rounded-xl border p-5">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* SEARCH */}

          <div>
            <label className="text-sm font-medium">
              Search
            </label>

            <input
              type="text"
              placeholder="Search disasters, locations..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2"
            />
          </div>

          {/* SOURCE */}

          <div>
            <label className="text-sm font-medium">
              Source
            </label>

            <select
              value={sourceFilter}
              onChange={(e) =>
                setSourceFilter(e.target.value)
              }
              className="mt-1 w-full rounded-lg border px-3 py-2"
            >
              <option value="All">
                All Sources
              </option>

              <option value="NewsAPI">
                NewsAPI
              </option>

              <option value="USGS">
                USGS
              </option>

              <option value="NASA EONET">
                NASA EONET
              </option>

              <option value="OpenWeather">
                OpenWeather
              </option>
            </select>
          </div>

          {/* SEVERITY */}

          <div>
            <label className="text-sm font-medium">
              Severity
            </label>

            <select
              value={severityFilter}
              onChange={(e) =>
                setSeverityFilter(e.target.value)
              }
              className="mt-1 w-full rounded-lg border px-3 py-2"
            >
              <option value="All">
                All Severity Levels
              </option>

              <option value="Critical">
                Critical
              </option>

              <option value="High">
                High
              </option>

              <option value="Moderate">
                Moderate
              </option>

              <option value="Low">
                Low
              </option>

              <option value="Unknown">
                Unknown
              </option>
            </select>
          </div>

        </div>

        <div className="mt-4 text-sm text-gray-500">
          Showing {filteredItems.length} of{" "}
          {items.length} events
        </div>

      </div>

      {/* INTELLIGENCE FEED */}

      <div className="space-y-4">

        {filteredItems.length === 0 ? (
          <div className="rounded-xl border p-8 text-center">
            <p className="font-medium">
              No matching intelligence found.
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Try changing your filters or search query.
            </p>
          </div>
        ) : (
          filteredItems.map((item, index) => (
            <IntelligenceCard
              key={item.id || index}
              item={item}
            />
          ))
        )}

      </div>

    </div>
  );
}


/* -------------------------------------------------- */
/* STAT CARD */
/* -------------------------------------------------- */

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-xl border p-5">

      <p className="text-sm text-gray-500">
        {title}
      </p>

      <p className="text-3xl font-bold mt-2">
        {value}
      </p>

    </div>
  );
}


/* -------------------------------------------------- */
/* INTELLIGENCE CARD */
/* -------------------------------------------------- */

function IntelligenceCard({
  item,
}: {
  item: IntelligenceItem;
}) {
  const ai = item.ai_analysis;

  const disasterType =
    ai?.disaster_type ||
    item.disaster_type ||
    item.type ||
    "Unknown";

  const severity =
    ai?.severity ||
    item.severity ||
    "Unknown";

  const confidence =
    ai?.confidence ??
    item.confidence;

  const summary =
    ai?.summary ||
    item.summary ||
    item.description ||
    "No summary available.";

  const recommendation =
    ai?.recommendation ||
    item.recommendation;

  return (
    <div className="rounded-xl border p-5 space-y-5">

      {/* BADGES */}

      <div className="flex flex-wrap items-center gap-2">

        <Badge>
          {item.source}
        </Badge>

        <Badge>
          {disasterType}
        </Badge>

        <SeverityBadge
          severity={severity}
        />

      </div>

      {/* TITLE */}

      <div>

        <h2 className="text-xl font-semibold">
          {item.title || "Untitled event"}
        </h2>

        {item.location && (
          <p className="text-sm text-gray-500 mt-2">
            Location: {item.location}
          </p>
        )}

        {item.timestamp && (
          <p className="text-xs text-gray-400 mt-1">
            {new Date(
              item.timestamp
            ).toLocaleString()}
          </p>
        )}

      </div>

      {/* GEMINI */}

      <div className="rounded-lg border p-4">

        <div className="flex items-center justify-between mb-3">

          <h3 className="font-semibold">
            Gemini AI Analysis
          </h3>

          {confidence !== undefined && (
            <span className="text-sm">
              Confidence:{" "}
              <strong>
                {(confidence * 100).toFixed(0)}%
              </strong>
            </span>
          )}

        </div>

        <p className="text-sm text-gray-700">
          {summary}
        </p>

      </div>

      {/* NLP */}

      {item.nlp_analysis && (
        <div className="rounded-lg border p-4">

          <h3 className="font-semibold mb-3">
            NLP Analysis
          </h3>

          <div className="space-y-3">

            {/* DISASTER TYPES */}

            {item.nlp_analysis
              .disaster_types
              ?.length ? (
              <TagGroup
                label="Disaster Types"
                values={
                  item.nlp_analysis
                    .disaster_types
                }
              />
            ) : null}

            {/* LOCATIONS */}

            {item.nlp_analysis
              .locations
              ?.length ? (
              <TagGroup
                label="Locations"
                values={
                  item.nlp_analysis
                    .locations
                }
              />
            ) : null}

            {/* KEYWORDS */}

            {item.nlp_analysis
              .keywords
              ?.length ? (
              <TagGroup
                label="Keywords"
                values={
                  item.nlp_analysis
                    .keywords
                    .slice(0, 10)
                }
              />
            ) : null}

          </div>

        </div>
      )}

      {/* RECOMMENDATION */}

      {recommendation && (
        <div className="rounded-lg border p-4">

          <h3 className="font-semibold mb-2">
            Emergency Recommendation
          </h3>

          <p className="text-sm text-gray-700">
            {recommendation}
          </p>

        </div>
      )}

      {/* SOURCE LINK */}

      {item.url && (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm underline"
        >
          View original source
        </a>
      )}

    </div>
  );
}


/* -------------------------------------------------- */
/* BADGES */
/* -------------------------------------------------- */

function Badge({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="px-3 py-1 rounded-full bg-gray-100 text-sm">
      {children}
    </span>
  );
}


function SeverityBadge({
  severity,
}: {
  severity: string;
}) {
  return (
    <span className="px-3 py-1 rounded-full bg-gray-100 text-sm font-medium">
      {severity}
    </span>
  );
}


/* -------------------------------------------------- */
/* TAG GROUP */
/* -------------------------------------------------- */

function TagGroup({
  label,
  values,
}: {
  label: string;
  values: string[];
}) {
  return (
    <div>

      <p className="text-xs font-medium text-gray-500 mb-2">
        {label}
      </p>

      <div className="flex flex-wrap gap-2">

        {values.map((value, index) => (
          <span
            key={`${value}-${index}`}
            className="px-2 py-1 rounded-md bg-gray-100 text-xs"
          >
            {value}
          </span>
        ))}

      </div>

    </div>
  );
}