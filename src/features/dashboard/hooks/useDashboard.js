import { useEffect, useState } from "react";
import { dashboardService } from "../services/dashboardService";

export function useDashboard() {
  const [stats, setStats] = useState([]);
  const [activity, setActivity] = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetch() {
      try {
        setLoading(true);
        setError(null);

        const [s, a, r] = await Promise.all([
          dashboardService.getStats(),
          dashboardService.getActivity(),
          dashboardService.getRevenue(),
        ]);

        if (!cancelled) {
          setStats(s);
          setActivity(a);
          setRevenue(r);
        }
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load dashboard.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetch();
    return () => {
      cancelled = true;
    };
  }, []);

  return { stats, activity, revenue, loading, error };
}
