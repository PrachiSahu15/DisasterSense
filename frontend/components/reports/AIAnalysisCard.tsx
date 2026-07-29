"use client";

import {
  Brain,
  AlertTriangle,
  FileText,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import type { AIAnalysis } from "@/app/reports/page";

interface AIAnalysisCardProps {
  analysis: AIAnalysis | null;
  loading: boolean;
}

export default function AIAnalysisCard({
  analysis,
  loading,
}: AIAnalysisCardProps) {
  if (loading) {
    return (
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-purple-100 p-3">
            <Brain className="h-6 w-6 text-purple-600 animate-pulse" />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              AI Analysis
            </h2>

            <p className="text-gray-500">
              Gemini AI is analyzing the uploaded image...
            </p>
          </div>

        </div>

        <div className="mt-8 space-y-4">

          <div className="h-16 animate-pulse rounded-xl bg-gray-200" />
          <div className="h-24 animate-pulse rounded-xl bg-gray-200" />
          <div className="h-24 animate-pulse rounded-xl bg-gray-200" />

        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-purple-100 p-3">
            <Brain className="h-6 w-6 text-purple-600" />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              AI Analysis
            </h2>

            <p className="text-gray-500">
              Upload an image to generate an AI-powered incident analysis.
            </p>
          </div>

        </div>

      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="mb-8 flex items-center gap-3">

        <div className="rounded-xl bg-purple-100 p-3">
          <Sparkles className="h-6 w-6 text-purple-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            AI Analysis Result
          </h2>

          <p className="text-gray-500">
            Generated automatically using Gemini AI.
          </p>
        </div>

      </div>

      <div className="space-y-5">

        {/* Disaster Type */}
        <div className="rounded-2xl bg-red-50 p-5">

          <div className="mb-2 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />

            <h3 className="font-semibold text-red-700">
              Disaster Type
            </h3>
          </div>

          <p className="text-lg font-medium">
            {analysis.disaster_type}
          </p>

        </div>

        {/* Severity */}
        <div className="rounded-2xl bg-orange-50 p-5">

          <div className="mb-2 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-orange-600" />

            <h3 className="font-semibold text-orange-700">
              Severity
            </h3>
          </div>

          <p className="text-lg font-medium">
            {analysis.severity}
          </p>

        </div>

        {/* Summary */}
        <div className="rounded-2xl bg-blue-50 p-5">

          <div className="mb-2 flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600" />

            <h3 className="font-semibold text-blue-700">
              Summary
            </h3>
          </div>

          <p>
            {analysis.summary}
          </p>

        </div>

        {/* Recommendation */}
        <div className="rounded-2xl bg-green-50 p-5">

          <div className="mb-2 flex items-center gap-2">
            <Brain className="h-5 w-5 text-green-600" />

            <h3 className="font-semibold text-green-700">
              Recommendation
            </h3>
          </div>

          <p>
            {analysis.recommendation}
          </p>

        </div>

      </div>

    </div>
  );
}