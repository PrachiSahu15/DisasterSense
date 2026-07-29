"use client";

import { useState } from "react";
import { Bell } from "lucide-react";

import AlertLocationCard from "@/components/alerts/AlertLocationCard";
import DisasterTypeCard from "@/components/alerts/DisasterTypeCard";
import NotificationMethodCard from "@/components/alerts/NotificationMethodCard";
import SeverityCard from "@/components/alerts/SeverityCard";
import QuietHoursCard from "@/components/alerts/QuietHoursCard";
import RecentAlertsCard from "@/components/alerts/RecentAlertsCard";
import SaveButton from "@/components/alerts/SaveButton";

export default function AlertsPage() {
  /* ---------------- Location ---------------- */

  const [city, setCity] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [radius, setRadius] = useState(10);

  /* ---------------- Disaster Types ---------------- */

  const [disasterTypes, setDisasterTypes] = useState<string[]>([
    "fire",
    "flood",
  ]);

  /* ---------------- Notification Methods ---------------- */

  const [notificationMethods, setNotificationMethods] = useState({
    push: true,
    email: false,
    sms: false,
  });

  /* ---------------- Severity ---------------- */

  const [severity, setSeverity] = useState<string[]>([
    "critical",
    "high",
  ]);

  /* ---------------- Quiet Hours ---------------- */

  const [quietHours, setQuietHours] = useState({
    enabled: true,
    start: "22:00",
    end: "06:00",
    allowCritical: true,
  });

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-10">

          <div className="inline-flex items-center gap-2 rounded-full bg-red-100 px-4 py-2 text-sm font-medium text-red-700">
            <Bell className="h-4 w-4" />
            Emergency Alerts
          </div>

          <h1 className="mt-4 text-4xl font-bold">
            Alerts & Notifications
          </h1>

          <p className="mt-3 text-lg text-gray-600">
            Customize which emergency alerts you receive and how
            you would like to be notified.
          </p>

        </div>

        <div className="space-y-8">

          <AlertLocationCard
            city={city}
            setCity={setCity}
            latitude={latitude}
            setLatitude={setLatitude}
            longitude={longitude}
            setLongitude={setLongitude}
            radius={radius}
            setRadius={setRadius}
          />

          <DisasterTypeCard
            selected={disasterTypes}
            setSelected={setDisasterTypes}
          />

          <NotificationMethodCard
            methods={notificationMethods}
            setMethods={setNotificationMethods}
          />

          <SeverityCard
            selected={severity}
            setSelected={setSeverity}
          />

          <QuietHoursCard
            quietHours={quietHours}
            setQuietHours={setQuietHours}
          />

          <RecentAlertsCard />

          <SaveButton
            data={{
              city,
              latitude,
              longitude,
              radius,
              disasterTypes,
              notificationMethods,
              severity,
              quietHours,
            }}
          />

        </div>

      </div>
    </main>
  );
}