import { useEffect, useState } from "react";
import { analyticsService } from "../services/analyticsService";

export function useAnalytics() {
  const [revenue, setRevenue] = useState([]);
  const [users, setUsers] = useState([]);
  const [conversion, setConversion] = useState([]);
  const [traffic, setTraffic] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetch() {
      try {
        setLoading(true);
        setError(null);

        const [r, u, c, t] = await Promise.all([
          analyticsService.getRevenue(),
          analyticsService.getUsers(),
          analyticsService.getConversion(),
          analyticsService.getTraffic(),
        ]);

        if (!cancelled) {
          setRevenue(r);
          setUsers(u);
          setConversion(c);
          setTraffic(t);
        }
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load analytics.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetch();
    return () => {
      cancelled = true;
    };
  }, []);

  return { revenue, users, conversion, traffic, loading, error };
}
