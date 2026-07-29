"use client";

import { useState } from "react";

import IncidentDetailsCard from "@/components/reports/IncidentDetailsCard";
import LocationCard from "@/components/reports/LocationCard";
import UploadImageCard from "@/components/reports/UploadImageCard";
import AIAnalysisCard from "@/components/reports/AIAnalysisCard";
import SubmitIncidentButton from "@/components/reports/SubmitIncidentButton";

export interface AIAnalysis {
  disaster_type: string;
  severity: string;
  summary: string;
  recommendation: string;
}

export default function ReportIncidentPage() {
  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [city, setCity] = useState("");

  const [latitude, setLatitude] = useState<number | null>(null);

  const [longitude, setLongitude] = useState<number | null>(null);

  const [image, setImage] = useState<File | null>(null);

  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);

  const [loadingAI, setLoadingAI] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">

      <div>

        <h1 className="text-4xl font-bold">
          Report Incident
        </h1>

        <p className="mt-2 text-gray-500">
          Report disasters with AI-powered analysis and location tracking.
        </p>

      </div>

      <IncidentDetailsCard
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
      />

      <LocationCard
        city={city}
        setCity={setCity}
        latitude={latitude}
        setLatitude={setLatitude}
        longitude={longitude}
        setLongitude={setLongitude}
      />

      <UploadImageCard
        image={image}
        setImage={setImage}
        analysis={analysis}
        setAnalysis={setAnalysis}
        loadingAI={loadingAI}
        setLoadingAI={setLoadingAI}
      />

      <AIAnalysisCard
        analysis={analysis}
        loading={loadingAI}
      />

      <SubmitIncidentButton
        submitting={submitting}
        setSubmitting={setSubmitting}
        data={{
          title,
          description,
          city,
          latitude,
          longitude,
          image,
          analysis,
        }}
      />

    </main>
  );
}