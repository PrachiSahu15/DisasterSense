"use client";

import { RefreshCw } from "lucide-react";

interface Props {
  total: number;
}

export default function MapHeader({ total }: Props) {
  return (
    <div className="flex items-center justify-between mb-5">

      <div>
        <h2 className="text-3xl font-bold">
          🌍 Live Mission Map
        </h2>

        <p className="text-slate-500 mt-1">
          Real-time AI monitored incidents
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-full">

          <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />

          LIVE

        </div>

        <div className="bg-slate-100 rounded-xl px-4 py-2">

          🚨 {total} Incidents

        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-3">

          <RefreshCw size={18} />

        </button>

      </div>

    </div>
  );
}