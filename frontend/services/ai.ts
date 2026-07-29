import api from "./api";

export const getAISummary = async () => {
  const response = await api.get("/ai/summary");
  return response.data;
};