"use client";

import useVision from "@/hooks/useVision";

export default function VisionCard() {
  const { upload, loading, result } = useVision();

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            👁️ Vision AI
          </h2>

          <p className="text-gray-500 mt-1">
            Upload a disaster image for AI-powered analysis
          </p>
        </div>

        <label className="cursor-pointer rounded-xl bg-gradient-to-r from-pink-500 to-red-500 px-5 py-3 text-white font-semibold shadow hover:scale-105 transition">
          Upload Image

          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) {
                upload(e.target.files[0]);
              }
            }}
          />
        </label>

      </div>

      {loading && (
        <div className="mt-8 flex items-center gap-3 text-blue-600 font-medium">
          <div className="h-5 w-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin"></div>
          Analyzing image...
        </div>
      )}

      {result && (
        <div className="mt-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="rounded-2xl bg-gray-50 p-5 border">

              <p className="text-sm text-gray-500">
                Disaster Type
              </p>

              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {result.disaster_type}
              </h3>

            </div>

            <div className="rounded-2xl bg-gray-50 p-5 border">

              <p className="text-sm text-gray-500">
                Severity
              </p>

              <span
                className={`mt-3 inline-flex rounded-full px-4 py-2 text-sm font-semibold
                ${
                  result.severity === "High"
                    ? "bg-red-100 text-red-700"
                    : result.severity === "Moderate"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {result.severity}
              </span>

            </div>

          </div>

          <div className="mt-6 rounded-2xl border bg-gray-50 p-6">

            <h4 className="text-lg font-bold text-gray-900">
              📄 Summary
            </h4>

            <p className="mt-3 leading-7 text-gray-700">
              {result.summary}
            </p>

          </div>

          <div className="mt-6 rounded-2xl border bg-gray-50 p-6">

            <h4 className="text-lg font-bold text-gray-900">
              🚨 Recommendation
            </h4>

            <p className="mt-3 leading-7 text-gray-700">
              {result.recommendation}
            </p>

          </div>

        </div>
      )}

    </div>
  );
}