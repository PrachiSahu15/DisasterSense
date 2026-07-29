"use client";

import { FileText } from "lucide-react";

interface IncidentDetailsCardProps {
  title: string;
  setTitle: React.Dispatch<React.SetStateAction<string>>;

  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
}

export default function IncidentDetailsCard({
  title,
  setTitle,
  description,
  setDescription,
}: IncidentDetailsCardProps) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-red-100 p-3">
          <FileText className="h-6 w-6 text-red-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Incident Details
          </h2>

          <p className="text-sm text-gray-500">
            Provide a clear title and description of the incident.
          </p>
        </div>

      </div>

      <div className="space-y-6">

        {/* Title */}
        <div>

          <label className="mb-2 block text-sm font-medium text-gray-700">
            Incident Title
          </label>

          <input
            type="text"
            placeholder="e.g. Fire near Central Market"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-200"
          />

        </div>

        {/* Description */}
        <div>

          <label className="mb-2 block text-sm font-medium text-gray-700">
            Description
          </label>

          <textarea
            rows={6}
            placeholder="Describe what happened, the affected area, possible hazards, and any other useful information..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-200"
          />

          <div className="mt-2 flex justify-end">
            <span className="text-sm text-gray-500">
              {description.length} characters
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}