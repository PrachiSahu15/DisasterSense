"use client";
import { createIncident } from "@/services/incidents";
import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";

import type { AIAnalysis } from "@/app/reports/page";

interface SubmitData {
  title: string;
  description: string;

  city: string;
  latitude: number | null;
  longitude: number | null;

  image: File | null;

  analysis: AIAnalysis | null;
}

interface SubmitIncidentButtonProps {
  submitting: boolean;
  setSubmitting: React.Dispatch<React.SetStateAction<boolean>>;

  data: SubmitData;
}

export default function SubmitIncidentButton({
  submitting,
  setSubmitting,
  data,
}: SubmitIncidentButtonProps) {
  const [success, setSuccess] = useState(false);

  async function handleSubmit() {
    if (!data.title.trim()) {
      alert("Please enter an incident title.");
      return;
    }

    if (!data.description.trim()) {
      alert("Please enter a description.");
      return;
    }

    if (!data.city.trim()) {
      alert("Please enter a city.");
      return;
    }

    if (!data.image) {
      alert("Please upload an image.");
      return;
    }

    if (!data.analysis) {
      alert("Please wait for AI analysis.");
      return;
    }

    try {
      setSubmitting(true);

      console.log("Incident Payload");

      console.log({
        title: data.title,
        description: data.description,
        city: data.city,
        latitude: data.latitude,
        longitude: data.longitude,

        disaster_type: data.analysis.disaster_type,
        severity: data.analysis.severity,
        summary: data.analysis.summary,
        recommendation: data.analysis.recommendation,
      });

      /*
      Next Step

      await createIncident(...)

      */

await createIncident({
  description: data.description,
  latitude: data.latitude ?? 0,
  longitude: data.longitude ?? 0,
  status: "Reported",

  disaster_type: data.analysis?.disaster_type,
  severity: data.analysis?.severity,
  summary: data.analysis?.summary,
  recommendation: data.analysis?.recommendation,
});

      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
      }, 3000);

    } catch (error) {
      console.error(error);
      alert("Failed to submit incident.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="sticky bottom-5 rounded-3xl border border-gray-200 bg-white p-6 shadow-lg">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h2 className="text-xl font-semibold">
            Submit Incident
          </h2>

          <p className="mt-1 text-gray-500">
            Review the AI analysis and submit the incident report.
          </p>

          {success && (
            <div className="mt-3 flex items-center gap-2 text-green-600">

              <CheckCircle2 className="h-5 w-5" />

              <span className="font-medium">
                Incident submitted successfully.
              </span>

            </div>
          )}

        </div>

        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-medium text-white transition hover:bg-red-700 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-5 w-5" />
              Submit Incident
            </>
          )}
        </button>

      </div>

    </div>
  );
}