"use client";

import IncidentMap from "@/components/map/IncidentMap";
import MapFilters from "@/components/map/MapFilters";
import MapLegend from "@/components/map/MapLegend";

export default function MapPage() {

  return (

    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">

        🗺 Live Disaster Map

      </h1>

      <MapFilters />

      <IncidentMap />

      <MapLegend />

    </div>

  );

}