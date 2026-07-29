import api from "@/services/api";

export const getWeather = async () => {
  const res = await api.get("/ai/weather");
  return res.data;
};