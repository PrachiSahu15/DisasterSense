interface Props {
  onSync: () => void;
  onExport: () => void;
}

export default function IncidentHeader({
  onSync,
  onExport,
}: Props) {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center mb-8 gap-4">

      <div>
        <h1 className="text-4xl font-bold">
          🚨 Incident Management
        </h1>

        <p className="text-gray-500 mt-2">
          Monitor, manage and respond to live disaster incidents.
        </p>
      </div>

      <div className="flex gap-3">

        <button
          onClick={onSync}
          className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
        >
          🔄 Sync News
        </button>

        <button
          onClick={onExport}
          className="bg-green-600 text-white px-5 py-3 rounded-xl hover:bg-green-700"
        >
          📥 Export CSV
        </button>

      </div>

    </div>
  );
}