import api from "@/services/api";

export const getNews = async () => {
    const res = await api.get("/ai/news");
    return res.data;
};