import { useState } from "react";
import { analyzeImage } from "@/services/vision";
import axios from "axios";

export default function useVision() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    async function upload(file: File) {
        setLoading(true);

        try {
            const data = await analyzeImage(file);
            console.log("Vision Success:", data);
            setResult(data.analysis);

        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("Status:", error.response?.status);
                console.log("Data:", error.response?.data);
                console.log("Headers:", error.response?.headers);
                console.log("Message:", error.message);
            } else {
                console.error(error);
            }
        } finally {
            setLoading(false);
        }
    }

    return {
        loading,
        result,
        upload,
    };
}