"use client";

import { Database } from "lucide-react";

export default function DataStorageCard() {
  const handleDownloadData = () => {
    alert("Your data download will be available soon.");
  };

  const handleClearCache = () => {
    alert("Application cache cleared successfully.");
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete your account? This action cannot be undone."
    );

    if (confirmed) {
      alert("Account deletion request submitted.");
    }
  };

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-orange-100 p-3">
          <Database className="h-6 w-6 text-orange-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Data & Storage
          </h2>

          <p className="text-sm text-gray-500">
            Manage your application data and storage preferences.
          </p>
        </div>

      </div>

      <div className="space-y-6">

        {/* Storage Usage */}

        <div className="rounded-2xl border border-gray-200 p-4">

          <div className="flex items-center justify-between">

            <div>
              <h3 className="font-semibold text-gray-900">
                Storage Usage
              </h3>

              <p className="text-sm text-gray-500">
                Cached maps, reports and AI analysis.
              </p>
            </div>

            <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
              24 MB
            </span>

          </div>

        </div>

        {/* Download Data */}

        <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-4">

          <div>

            <h3 className="font-semibold text-gray-900">
              Download My Data
            </h3>

            <p className="text-sm text-gray-500">
              Export your reports, settings and profile.
            </p>

          </div>

          <button
            type="button"
            onClick={handleDownloadData}
            className="rounded-xl bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
          >
            Download
          </button>

        </div>

        {/* Clear Cache */}

        <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-4">

          <div>

            <h3 className="font-semibold text-gray-900">
              Clear Cache
            </h3>

            <p className="text-sm text-gray-500">
              Remove temporary files to free up storage.
            </p>

          </div>

          <button
            type="button"
            onClick={handleClearCache}
            className="rounded-xl bg-amber-500 px-5 py-2 text-white transition hover:bg-amber-600"
          >
            Clear
          </button>

        </div>

        {/* Delete Account */}

        <div className="rounded-2xl border border-red-300 bg-red-50 p-5">

          <h3 className="font-semibold text-red-700">
            Danger Zone
          </h3>

          <p className="mt-2 text-sm text-red-600">
            Permanently delete your account and all associated disaster reports,
            alerts and personal information.
          </p>

          <button
            type="button"
            onClick={handleDeleteAccount}
            className="mt-5 rounded-xl bg-red-600 px-5 py-2 text-white transition hover:bg-red-700"
          >
            Delete Account
          </button>

        </div>

      </div>

    </div>
  );
}