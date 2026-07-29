"use client";

import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";

import FitBounds from "./FitBounds";
import IncidentPopup from "./IncidentPopup";
import MapToolbar from "./MapToolbar";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface Incident {
  id: number;
  disaster_type: string;
  severity: string;
  status: string;
  latitude: number;
  longitude: number;
}

interface Props {
  incidents: Incident[];
}

/* ---------------- MAP CONTROLLER ---------------- */

function MapController({
  searchLocation,
  locateTrigger,
  resetTrigger,
}: {
  searchLocation: string;
  locateTrigger: number;
  resetTrigger: number;
}) {
  const map = useMap();

  // SEARCH
  useEffect(() => {
    if (!searchLocation) return;

    async function search() {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            searchLocation
          )}`
        );

        const data = await res.json();

        if (data.length > 0) {
          map.flyTo(
            [
              Number(data[0].lat),
              Number(data[0].lon),
            ],
            12,
            { duration: 2 }
          );
        } else {
          alert("Location not found");
        }
      } catch (err) {
        console.error(err);
      }
    }

    search();
  }, [searchLocation, map]);

  // MY LOCATION
  useEffect(() => {
    if (locateTrigger === 0) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        map.flyTo(
          [
            position.coords.latitude,
            position.coords.longitude,
          ],
          14,
          {
            duration: 2,
          }
        );
      },
      () => {
        alert("Location permission denied.");
      }
    );
  }, [locateTrigger, map]);

  // RESET MAP
  useEffect(() => {
    if (resetTrigger === 0) return;

    map.flyTo(
      [20.7453, 78.6022],
      6,
      {
        duration: 2,
      }
    );
  }, [resetTrigger, map]);

  return null;
}

/* ---------------- MAIN COMPONENT ---------------- */

export default function LeafletMap({
  incidents,
}: Props) {
  const [searchLocation, setSearchLocation] = useState("");

  const [locateTrigger, setLocateTrigger] = useState(0);

  const [resetTrigger, setResetTrigger] = useState(0);

  const positions = incidents
    .filter(
      (i) =>
        i.latitude !== 0 &&
        i.longitude !== 0
    )
    .map(
      (i) =>
        [
          i.latitude,
          i.longitude,
        ] as [number, number]
    );

  return (
    <>
      <MapToolbar
        onSearch={setSearchLocation}
        onLocate={() =>
          setLocateTrigger((prev) => prev + 1)
        }
        onReset={() =>
          setResetTrigger((prev) => prev + 1)
        }
      />

      <MapContainer
        center={[20.7453, 78.6022]}
        zoom={12}
        scrollWheelZoom
        style={{
          height: "600px",
          width: "100%",
          borderRadius: "24px",
        }}
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController
          searchLocation={searchLocation}
          locateTrigger={locateTrigger}
          resetTrigger={resetTrigger}
        />

        {positions.length > 0 && (
          <FitBounds positions={positions} />
        )}

        {incidents.map((incident) => {
          if (
            incident.latitude === 0 ||
            incident.longitude === 0
          ) {
            return null;
          }

          return (
            <Marker
              key={incident.id}
              position={[
                incident.latitude,
                incident.longitude,
              ]}
            >
              <Popup>
                <IncidentPopup incident={incident} />
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </>
  );
}