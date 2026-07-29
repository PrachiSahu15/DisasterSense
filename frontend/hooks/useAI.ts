"use client";

import { useEffect, useState } from "react";
import { getAISummary } from "@/services/ai";

export default function useAI() {

  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {

    async function fetchAI() {

      const data = await getAISummary();

      setSummary(data);

    }

    fetchAI();

  }, []);

  return summary;

}