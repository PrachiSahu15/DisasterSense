"use client";

import { useState } from "react";

import ProfileCard from "@/components/settings/ProfileCard";
import AlertPreferencesCard from "@/components/settings/AlertPreferencesCard";
import LocationSettingsCard from "@/components/settings/LocationSettingsCard";
import AppearanceCard from "@/components/settings/AppearanceCard";
import PrivacyCard from "@/components/settings/PrivacyCard";
import DataStorageCard from "@/components/settings/DataStorageCard";
import SaveSettingsButton from "@/components/settings/SaveSettingsButton";

export default function SettingsPage() {
  /* ---------------- Profile ---------------- */

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [phone, setPhone] = useState("");

  /* ---------------- Alert Preferences ---------------- */

  const [disasterTypes, setDisasterTypes] = useState<string[]>([]);

  const [notificationMethods, setNotificationMethods] = useState<string[]>([
    "Email",
  ]);

  const [alertRadius, setAlertRadius] = useState(20);

  const [quietHours, setQuietHours] = useState(false);

  /* ---------------- Location ---------------- */

  const [city, setCity] = useState("");

  const [latitude, setLatitude] = useState<number | null>(null);

  const [longitude, setLongitude] = useState<number | null>(null);

  /* ---------------- Appearance ---------------- */

  const [theme, setTheme] = useState("System");

  const [language, setLanguage] = useState("English");

  /* ---------------- Privacy ---------------- */

  const [twoFactor, setTwoFactor] = useState(false);
  const [locationSharing, setLocationSharing] = useState(true);

const [analyticsSharing, setAnalyticsSharing] = useState(true);
  return (
    <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">

      <div>

        <h1 className="text-4xl font-bold">
          Settings
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your account, notifications, privacy, and application preferences.
        </p>

      </div>

      <ProfileCard
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        phone={phone}
        setPhone={setPhone}
      />

      <AlertPreferencesCard
        disasterTypes={disasterTypes}
        setDisasterTypes={setDisasterTypes}
        notificationMethods={notificationMethods}
        setNotificationMethods={setNotificationMethods}
        alertRadius={alertRadius}
        setAlertRadius={setAlertRadius}
        quietHours={quietHours}
        setQuietHours={setQuietHours}
      />

      <LocationSettingsCard
        city={city}
        setCity={setCity}
        latitude={latitude}
        setLatitude={setLatitude}
        longitude={longitude}
        setLongitude={setLongitude}
      />

      <AppearanceCard
        theme={theme}
        setTheme={setTheme}
        language={language}
        setLanguage={setLanguage}
      />

<PrivacyCard
  twoFactor={twoFactor}
  setTwoFactor={setTwoFactor}
/>

      <DataStorageCard />

<SaveSettingsButton
  data={{
    name,
    email,
    phone,
    disasterTypes,
    notificationMethods,
    alertRadius,
    quietHours,
    city,
    latitude,
    longitude,
    theme,
    language,
    twoFactor,
  }}
/>
    </main>
  );
}