"use client";

import { Search, LocateFixed, RotateCcw } from "lucide-react";
import { useState } from "react";

interface Props {
  onSearch: (city: string) => void;
  onLocate: () => void;
  onReset: () => void;
}

export default function MapToolbar({
  onSearch,
  onLocate,
  onReset,
}: Props) {
  const [city, setCity] = useState("");

  return (
    <div className="flex gap-3 mb-5">

      <div className="flex items-center bg-white rounded-xl shadow px-4 py-2 w-80">

        <Search size={18} className="text-gray-500 mr-2"/>

        <input
          value={city}
          onChange={(e)=>setCity(e.target.value)}
          onKeyDown={(e)=>{
            if(e.key==="Enter"){
              onSearch(city);
            }
          }}
          placeholder="Search city..."
          className="outline-none flex-1"
        />

      </div>

      <button
        onClick={()=>onSearch(city)}
        className="bg-blue-600 text-white rounded-xl px-4 hover:bg-blue-700"
      >
        Search
      </button>

      <button
        onClick={onLocate}
        className="bg-white rounded-xl shadow px-4 hover:bg-gray-100"
      >
        <LocateFixed/>
      </button>

      <button
        onClick={onReset}
        className="bg-white rounded-xl shadow px-4 hover:bg-gray-100"
      >
        <RotateCcw/>
      </button>

    </div>
  );
}