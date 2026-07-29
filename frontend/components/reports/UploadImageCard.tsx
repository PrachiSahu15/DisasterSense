"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Camera, Loader2, Trash2, Upload } from "lucide-react";
import type { AIAnalysis } from "@/app/reports/page";
import { analyzeImage } from "@/services/vision";
interface UploadImageCardProps {
  image: File | null;
  setImage: React.Dispatch<React.SetStateAction<File | null>>;

  analysis: AIAnalysis | null;
  setAnalysis: React.Dispatch<React.SetStateAction<AIAnalysis | null>>;

  loadingAI: boolean;
  setLoadingAI: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function UploadImageCard({
  image,
  setImage,
  analysis,
  setAnalysis,
  loadingAI,
  setLoadingAI,
}: UploadImageCardProps) {
const [preview, setPreview] = useState<string | null>(null);

useEffect(() => {
  if (!image) {
    setPreview(null);
    return;
  }

  const objectUrl = URL.createObjectURL(image);

  setPreview(objectUrl);

  return () => {
    URL.revokeObjectURL(objectUrl);
  };
}, [image]);

async function handleImageChange(
  event: React.ChangeEvent<HTMLInputElement>
) {
  const file = event.target.files?.[0];

  if (!file) return;

  setImage(file);
  setAnalysis(null);

  try {
    setLoadingAI(true);

const result = await analyzeImage(file);

setAnalysis(result.analysis);
  } catch (error) {
    console.error(error);
    alert("Failed to analyze image.");
  } finally {
    setLoadingAI(false);
  }
}

  function removeImage() {
    setImage(null);
    setAnalysis(null);
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-purple-100 p-3">
          <Camera className="h-6 w-6 text-purple-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Upload Evidence
          </h2>

          <p className="text-sm text-gray-500">
            Upload a photo of the incident for AI analysis.
          </p>
        </div>

      </div>

      {!image ? (
        <label className="flex h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 transition hover:border-purple-400 hover:bg-purple-50">

          <Upload className="mb-4 h-14 w-14 text-gray-400" />

          <h3 className="text-lg font-semibold">
            Upload Image
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            PNG, JPG or JPEG
          </p>

          <input
            hidden
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

        </label>
      ) : (
        <div className="space-y-5">

          <div className="overflow-hidden rounded-2xl">

      {preview && (
  <Image
    src={preview}
    alt="Incident Preview"
    width={800}
    height={600}
    className="h-auto w-full object-cover"
  />
)}

          </div>

          <div className="flex justify-between">

            <p className="text-sm text-gray-500">
              {image.name}
            </p>

            <button
               type="button"
              onClick={removeImage}
              className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-red-600 transition hover:bg-red-100"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>

          </div>

          {loadingAI && (
            <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4">

              <Loader2 className="h-5 w-5 animate-spin text-blue-600" />

              <span className="text-blue-700">
                AI is analyzing the image...
              </span>

            </div>
          )}

        </div>
      )}

    </div>
  );
}