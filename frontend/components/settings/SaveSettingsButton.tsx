"use client";

import { Save } from "lucide-react";
import { updateSettings } from "@/services/settings";
interface SaveSettingsButtonProps {
  data: {
    name: string;
    email: string;
    phone: string;

    disasterTypes: string[];
    notificationMethods: string[];
    alertRadius: number;
    quietHours: boolean;

    city: string;
    latitude: number | null;
    longitude: number | null;

    theme: string;
    language: string;

    twoFactor: boolean;
  };
}

export default function SaveSettingsButton({
  data,
}: SaveSettingsButtonProps) {
  const handleSave = async () => {
    try {
        await updateSettings(data);
      console.log("Settings:", data);


      alert("Settings saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to save settings.");
    }
  };

  return (
    <div className="flex justify-end">

      <button
        type="button"
        onClick={handleSave}
        className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow transition hover:bg-blue-700"
      >
        <Save className="h-5 w-5" />
        Save Changes
      </button>

    </div>
  );
}