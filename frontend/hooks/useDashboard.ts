"use client";

import { useEffect, useState } from "react";
import { getDashboardStats } from "@/services/dashboard";

export default function useDashboard() {

    const [stats, setStats] = useState<any>(null);

    const [loading, setLoading] = useState(true);

    async function load() {

        const data = await getDashboardStats();

        setStats(data);

        setLoading(false);
    }

    useEffect(() => {

        load();

        const interval = setInterval(load, 30000);

        return () => clearInterval(interval);

    }, []);

    return {
        stats,
        loading
    };
}