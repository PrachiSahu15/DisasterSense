"use client";

interface Props {
  incident: any;
  onClose: () => void;
}

export default function IncidentDetailsModal({
  incident,
  onClose,
}: Props) {
  if (!incident) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            🚨 {incident.disaster_type}
          </h2>

          <button
            onClick={onClose}
            className="text-2xl"
          >
            ✕
          </button>

        </div>

        <div className="space-y-4">

          <p>
            <strong>Severity:</strong> {incident.severity}
          </p>

          <p>
            <strong>Status:</strong> {incident.status}
          </p>

          <p>
            <strong>Coordinates:</strong>{" "}
            {incident.latitude}, {incident.longitude}
          </p>

          <div>

            <h3 className="font-bold mb-2">
              🤖 AI Summary
            </h3>

            <p>
              {incident.summary || "No summary available"}
            </p>

          </div>

          <div>

            <h3 className="font-bold mb-2">
              💡 Recommendation
            </h3>

            <p>
              {incident.recommendation ||
                "No recommendation available"}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}