import api from "@/services/api";

/* ---------- Types ---------- */

export interface CreateIncidentRequest {
  description: string;
  latitude: number;
  longitude: number;
  status: string;

  disaster_type?: string;
  severity?: string;
  summary?: string;
  recommendation?: string;
  image_path?: string;
}

export interface UpdateIncidentRequest {
  disaster_type?: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  severity?: string;
  status?: string;
}

/* ---------- Create ---------- */

export async function createIncident(
  incident: CreateIncidentRequest
) {
  const response = await api.post(
    "/incidents",
    incident
  );

  return response.data;
}

/* ---------- Get All ---------- */

export async function getIncidents() {
  const response = await api.get("/incidents");

  return response.data;
}

/* ---------- Get One ---------- */

export async function getIncident(
  id: number
) {
  const response = await api.get(
    `/incidents/${id}`
  );

  return response.data;
}

/* ---------- Update ---------- */

export async function updateIncident(
  id: number,
  incident: UpdateIncidentRequest
) {
  const response = await api.put(
    `/incidents/${id}`,
    incident
  );

  return response.data;
}

/* ---------- Delete ---------- */

export async function deleteIncident(
  id: number
) {
  const response = await api.delete(
    `/incidents/${id}`
  );

  return response.data;
}

/* ---------- My Incidents ---------- */

export async function getMyIncidents() {
  const response = await api.get(
    "/my-incidents"
  );

  return response.data;
}

/* ---------- Search ---------- */

export async function searchIncidents(
  params: {
    disaster_type?: string;
    severity?: string;
    status?: string;
  }
) {
  const response = await api.get(
    "/search",
    {
      params,
    }
  );

  return response.data;
}

/* ---------- Dashboard ---------- */

export async function getDashboard() {
  const response = await api.get(
    "/dashboard"
  );

  return response.data;
}