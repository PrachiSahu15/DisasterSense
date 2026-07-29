import api from "@/services/api";

export interface Settings {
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
  locationSharing: boolean;
  analyticsSharing: boolean;
}

export async function getSettings(): Promise<Settings> {
  const response = await api.get<Settings>("/settings");
  return response.data;
}

export async function updateSettings(
  settings: Settings
): Promise<Settings> {
  const response = await api.put<Settings>(
    "/settings",
    settings
  );

  return response.data;
}