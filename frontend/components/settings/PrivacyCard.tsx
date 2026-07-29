"use client";

import { ShieldCheck } from "lucide-react";

interface PrivacyCardProps {
  twoFactor: boolean;
  setTwoFactor: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function PrivacyCard({
  twoFactor,
  setTwoFactor,
}: PrivacyCardProps) {
  const Toggle = ({
    enabled,
    onToggle,
  }: {
    enabled: boolean;
    onToggle: () => void;
  }) => (
    <button
      type="button"
      onClick={onToggle}
      className={`relative h-7 w-14 rounded-full transition ${
        enabled ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
          enabled ? "left-8" : "left-1"
        }`}
      />
    </button>
  );

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-blue-100 p-3">
          <ShieldCheck className="h-6 w-6 text-blue-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Privacy & Security
          </h2>

          <p className="text-sm text-gray-500">
            Control your account security and privacy preferences.
          </p>
        </div>

      </div>

      <div className="space-y-5">

        {/* Two Factor Authentication */}

        <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-4">

          <div>
            <h3 className="font-semibold text-gray-900">
              Two-Factor Authentication
            </h3>

            <p className="text-sm text-gray-500">
              Add an extra layer of security to your account.
            </p>
          </div>

          <Toggle
            enabled={twoFactor}
            onToggle={() => setTwoFactor(!twoFactor)}
          />

        </div>

        {/* Location Sharing */}

        <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-4">

          <div>
            <h3 className="font-semibold text-gray-900">
              Share Live Location
            </h3>

            <p className="text-sm text-gray-500">
              Allow DisasterSense to use your live location for nearby alerts.
            </p>
          </div>

          <Toggle
            enabled={true}
            onToggle={() => {}}
          />

        </div>

        {/* Analytics */}

        <div className="flex items-center justify-between rounded-2xl border border-gray-200 p-4">

          <div>
            <h3 className="font-semibold text-gray-900">
              Anonymous Usage Analytics
            </h3>

            <p className="text-sm text-gray-500">
              Help improve DisasterSense by sharing anonymous usage data.
            </p>
          </div>

          <Toggle
            enabled={true}
            onToggle={() => {}}
          />

        </div>

        {/* Session */}

        <div className="rounded-2xl bg-blue-50 p-4">

          <h3 className="font-semibold text-blue-700">
            Account Security
          </h3>

          <p className="mt-2 text-sm text-gray-700">
            Your password is securely encrypted. Enable two-factor authentication
            for additional protection.
          </p>

        </div>

      </div>

    </div>
  );
}