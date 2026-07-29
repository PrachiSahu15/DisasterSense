import api from "@/services/api";

export interface AIAnalysis {
  disaster_type: string;
  severity: string;
  summary: string;
  recommendation: string;
}

export interface VisionResponse {
  image_path: string;
  analysis: AIAnalysis;
}

export async function analyzeImage(
  image: File
): Promise<VisionResponse> {
  const formData = new FormData();

  formData.append("file", image);

  const response = await api.post<VisionResponse>(
    "/vision/analyze",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
  
}
export const analyzeVision = analyzeImage;