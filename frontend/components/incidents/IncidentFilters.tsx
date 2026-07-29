"use client";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  onSearch: () => void;

  severity: string;
  onSeverityChange: (value: string) => void;

  disasterType: string;
  onDisasterTypeChange: (value: string) => void;

  status: string;
  onStatusChange: (value: string) => void;
}

export default function IncidentFilters({
  search,
  onSearchChange,
  onSearch,
  severity,
  onSeverityChange,
  disasterType,
  onDisasterTypeChange,
  status,
  onStatusChange,
}: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">

      <input
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search Disaster..."
        className="border rounded-xl p-3"
      />

      <select
        value={disasterType}
        onChange={(e) => onDisasterTypeChange(e.target.value)}
        className="border rounded-xl p-3"
      >
        <option value="">All Types</option>
        <option value="Flood">Flood</option>
        <option value="Fire">Fire</option>
        <option value="Earthquake">Earthquake</option>
        <option value="Cyclone">Cyclone</option>
        <option value="Landslide">Landslide</option>
      </select>

      <select
        value={severity}
        onChange={(e) => onSeverityChange(e.target.value)}
        className="border rounded-xl p-3"
      >
        <option value="">All Severity</option>
        <option value="Low">Low</option>
        <option value="Moderate">Moderate</option>
        <option value="High">High</option>
        <option value="Critical">Critical</option>
      </select>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="border rounded-xl p-3"
      >
        <option value="">All Status</option>
        <option value="Reported">Reported</option>
        <option value="Verified">Verified</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <button
        onClick={onSearch}
        className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
      >
        🔍 Search
      </button>

    </div>
  );
}