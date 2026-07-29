import api from "@/services/api";

export const getDashboardStats = async () => {
    const response = await api.get("/dashboard/stats");
    return response.data;
};

export const getRecentIncidents = async () => {
  const response = await api.get("/dashboard/recent");
  return response.data;
};

export const getSeverity = async () => {
  const response = await api.get("/dashboard/severity");
  return response.data;
};

export const getDisasterTypes = async () => {
  const response = await api.get("/dashboard/disaster-types");
  return response.data;
};