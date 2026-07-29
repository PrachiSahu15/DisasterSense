"use client";

import { useState } from "react";
import IncidentHeader from "@/components/incidents/IncidentHeader";
import useIncidents from "@/hooks/useIncidents";
import IncidentStats from "@/components/incidents/IncidentStats";
import IncidentFilters from "@/components/incidents/IncidentFilters";
import IncidentTable from "@/components/incidents/IncidentTable";
import { exportIncidentsCSV } from "@/lib/exportCSV";


export default function IncidentsPage() {
  const { incidents, loading } = useIncidents();
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [state, setState] = useState("");
  const [severity, setSeverity] = useState("");
  const [disasterType, setDisasterType] = useState("");
  const [status, setStatus] = useState("");

const filteredIncidents = incidents.filter((incident: any) => {

  const searchMatch =
    appliedSearch === "" ||
    incident.disaster_type
      ?.toLowerCase()
      .includes(appliedSearch.toLowerCase());

  const typeMatch =
    disasterType === "" ||
    incident.disaster_type === disasterType;

  const severityMatch =
    severity === "" ||
    incident.severity === severity;

  const statusMatch =
    status === "" ||
    incident.status === status;

  return (
    searchMatch &&
    typeMatch &&
    severityMatch &&
    statusMatch
  );
});

  if (loading) {
    return (
      <div className="p-8">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-8">
      <IncidentHeader
       onSync={() => console.log("Sync")}
       onExport={() => exportIncidentsCSV(filteredIncidents)}
       />

      <IncidentStats
        total={filteredIncidents.length}
        active={
          filteredIncidents.filter(
            (i: any) => i.status === "Active"
          ).length
        }
        high={
          filteredIncidents.filter(
            (i: any) => i.severity === "High"
          ).length
        }
        critical={
          filteredIncidents.filter(
            (i: any) => i.severity === "Critical"
          ).length
        }
      />

  <IncidentFilters
  search={search}
  onSearchChange={setSearch}
  onSearch={() => setAppliedSearch(search)}

  disasterType={disasterType}
  onDisasterTypeChange={setDisasterType}

  severity={severity}
  onSeverityChange={setSeverity}

  status={status}
  onStatusChange={setStatus}
/>

      <IncidentTable incidents={filteredIncidents} />
    </div>
  );
}