import { saveAs } from "file-saver";

export function exportIncidentsCSV(incidents: any[]) {
  if (incidents.length === 0) {
    alert("No incidents to export.");
    return;
  }

  const headers = [
    "Type",
    "Severity",
    "Status",
    "Latitude",
    "Longitude",
    "Summary",
    "Recommendation",
  ];

  const rows = incidents.map((i) => [
    i.disaster_type,
    i.severity,
    i.status,
    i.latitude,
    i.longitude,
    i.summary,
    i.recommendation,
  ]);

  const csv = [
    headers.join(","),
    ...rows.map((r) => r.join(",")),
  ].join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  saveAs(blob, "incidents.csv");
}